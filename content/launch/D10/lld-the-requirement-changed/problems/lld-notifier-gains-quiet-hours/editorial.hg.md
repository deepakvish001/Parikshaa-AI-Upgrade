## Samasya

**Messages ko rukne do, bina notifier ko ye bataye ki wo kyun ruke hain.**

```text
Input                         Output
9                             yes
follow asha mess              yes
follow ravi mess              asha:dinner ravi:dinner
quiet asha 1320 420           ravi:leftovers
publish 1300 mess dinner      ravi:lights
publish 1330 mess leftovers   2
publish 1400 mess lights      -
waiting asha                  asha:leftovers,lights
tick 1859
tick 1860
```

`asha` 1320 se quiet hai, isliye do texts rukte hain aur 1860 par saath jaate hain. `ravi` ka koi rule nahi, isliye uska release minute hamesha publish ka minute hai.

## Samasya samjho

- Turant bhejna bas wo case hai jisme release minute `now` hai.
- Har rule minute ko aage badhata hai ya waisa chhodta hai. Isiliye kai rules ek ke baad ek chal sakte hain.
- Sender ko sirf `tick` call karta hai, isliye kya saath jaayega ye ek hi jagah tay hota hai.

> **Note:** Nayi requirement ka mushkil hissa wo ek sawaal dhoondhna hai jiska jawab uske saare cases dete hain.

## Hal tak pahuncho

### Example 1: ek dukaan jo apne customers ko likhti hai

600 se 700 tak quiet, phir 650 par digest. 610 ka text 700 par jaata hai, aur digest use agle din ke 650 par le jaata hai, yaani 2090. Digest pehle ho to 610 se 650 aur phir 700 banta hai.

**Kyun ye example?** Dono jawab alag hain, isliye rules ka kram contract ka hissa hai.

### Brute force

`publish` mein quiet hours aur digest ke fields aur `if` daalo, phir subah wale method mein dobara. Har naya rule cases ko dugna karta hai, aur `EverySlot` unme hai hi nahi.

### Optimal

Har rule `releaseAt` wali ek class hai. `publish` text ko uske minute ke saath rakhta hai, `tick` jo due hai wo bhejta hai. Urgent text ko bas `now` milta hai, isliye uska alag raasta nahi chahiye.

```text
 «interface» Sender <----- Notifier ---------> Person (one a user)
   send(user, texts)       follow, unfollow    topics
                           addRule, publish    rules  0..*
                           tick, waiting       waiting (minute, text)
                                                  |
                    «interface» Rule <------------+
                       releaseAt(now)
                       ^      ^     ^
              QuietHours DailyDigest EverySlot (the program's)
```

## Code likho

Ek `Notifier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(u · r + m) for a publish hai aur extra space O(u + m) hai.

Aam galti: Har tick par rules se dobara poochhna. Tab 500 ka digest chhoot jaata hai jab ticks 499 aur 501 par aayein. Minute ek hi baar pakka karo, jab message publish ho.

**"Ye kab jaaye?" ko ek number banao, aur number rakh lo.**
