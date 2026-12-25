## Samasya

**Kai threads ek ke baad ek aise order mein kaise bajayein jo line ke ant tak jaaye aur wapas aaye?**

```text
Input   Output
1       1:0 2:1 3:2 4:1 5:0 6:1 7:2
3 7
```

Teen cabins mein raasta 0, 1, 2, 1 hai, to har chaar turns mein dohrata hai. Turns 5, 6 aur 7 cabins 0, 1 aur 2 bajaate hain.

## Samasya samjho

- Har cabin ka ek thread hai, aur har thread `work` ek baar call karta hai.
- Log tab likha jaata hai jab `ring` khatam ho, to wo khatam hone ka asli order dikhata hai.

> **Note:** program aakhri cabin ko pehle shuru karta hai, to shuru hone ka order madad nahi karta.

## Hal tak pahuncho

### Example 1: chaar cabins

Chaar cabins mein raasta 0, 1, 2, 3, 2, 1 hai aur phir dohrata hai. Turn 1 cabin 0 ka hai. Baaki threads jaagte hain, dekhte hain ki turn unka nahi aur phir so jaate hain. Door wale kinaare par turn 4 ke baad agli ring cabin 2 ki hai, cabin 0 ki nahi.

**Kyun ye example?** isme mudne wali jagah dikhti hai, jahan seedha circle galat ho jaata hai.

### Brute force

Har cabin ko apna loop do aur ummeed rakho ki threads sahi order mein chalein. Scheduler koi vaada nahi karta, to order har run mein badal sakta hai.

### Optimal

Ek turn number mutex ke andar rakho. Ek function batata hai ki turn kis cabin ka hai: `p` ko turn minus ek, modulo `2k - 2` lo; jab tak `p`, `k` se chhota hai cabin `p` hai, uske baad `2k - 2 - p`. Ek cabin special case hai. Har thread tab tak wait karta hai jab tak turn uske cabin ka na ho ya saare turns khatam na hon, turn pakde hue ring karta hai, ek badhata hai aur `notify_all` karta hai, kyunki agla sirf ek khaas thread ja sakta hai.

## Code likho

Ek `TurnLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * k) hai aur extra space O(1) hai.

Aam galti: `notify_one` use karna; wo galat cabin ko jaga sakta hai, jo phir so jaata hai, aur koi aage nahi badhta.

**Sote threads ek jaise na hon to sabko jagana padta hai.**
