## Samasya

**Har seat ka har hissa ek waqt me ek hi vyakti ko becho, aur bheed ko ek sasta, thoda purana number dikhao.**

```text
Input               Output
11                  asha seat 1
2 5 10 5            0-4 free 1
hold 0 asha 0 2     ravi seat 1
count 1 0 4         asha paid
hold 2 ravi 2 4     meena seat 2
pay 3 asha          0-4 free 1
hold 4 meena 1 3    sunil none
count 5 0 4         ravi refund
hold 5 sunil 0 4    sunil seat 2
pay 12 ravi         2-4 free 1
hold 12 sunil 3 4
count 12 2 4
```

Asha stop 2 par utarti hai aur Ravi wahin chadhta hai, isliye dono ke paas seat 1 hai. Ravi 12 par payment karta hai, theek usi second jab uska hold khatam hota hai, aur paise wapas paata hai.

## Samasya samjho

- Ek seat par do journeys tabhi takraati hain jab koi hissa saajha ho. Ek stop par milna takraav nahi.
- Jis phone ko jawab nahi mila wo phir poochta hai. Doosre hold ko wahi seat deni hai, ek aur nahi.
- Page kuch second galat ho sakta hai; hold kabhi nahi.

> **Note:** Koi timer nahi chalta. Khatam hold ko agli call saaf karti hai, chahe wo kisi ki bhi ho.

## Hal tak pahuncho

### Example 1: lamba stretch bacha kar rakho

Seat 1 stop 0 se 5 tak free hai, seat 2 sirf 3 se 5 tak. Kisi ko 3 se 4 chahiye. Seat 1 chal jaati, par tab koi us par 0 se 5 tak nahi ja sakta. Seat 2 ka stretch chhota hai, 5 ke saamne 2 hisse, isliye wahi di jaati hai aur seat 1 poori bachti hai.

**Kyun ye example?** Pehli free seat dete jaao to lambi journeys ek ek karke toot jaati hain, aur train aise chhote gaps ke saath nikalti hai jo kisi ke kaam ke nahi.

### Brute force

Saare tickets ki list rakho aur usse nikaalo ki kiske paas kya hai. Har call poora din phir padhti hai, har seat aur har stretch ke liye.

### Optimal

Har seat ko ek line do jisme har hisse ki ek jagah ho, aur wahan maalik ka naam likho. Har method pehle khatam holds saaf kare; saare holds barabar lambe hain, isliye jis kram me bane usi me khatam hote hain aur ek seedhi queue kaafi hai. Hold, payment aur cancel sirf yahi lines dekhte hain. `count` ki apni chhoti table hai jise koi doosra method nahi padhta.

## Code likho

Ek `Train` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(seats · stops) per call hai aur extra space O(seats · stops + names) hai.

Aam galti: Dikhte number ko faisla karne dena. Tab page ka 0 ek inkaar ban jaata hai, jabki seat kuch second pehle laut aayi, aur page ka 3 ek vaada jo koi nibha nahi sakta.

**Bheed ko andaaza dikhao, par seat tabhi do jab khud seat ko dekh lo.**
