## Samasya

**Normal steps aur repair steps ko kaise lagate ho ki error seedha agle repair par kood jaaye?**

```text
Input       Output
10 5        1 got 10
add 5 1     2 got 15
need 20 0   4 saw short20
add 100 0   5 got 7
fix 7 2     passed 8
add 1 0
```

Desk 1 15 deta hai, desk 2 reject karta hai, desk 3 kabhi nahi chalta, warden 7 return karta hai, aur desk 5 usmein 1 jodta hai.

## Samasya samjho

- Desk ko points milte hain; warden ko error object milta hai.
- Stage turant throw kare ya baad mein reject, dono ka behaviour same hona chahiye.

> **Note:** chain mein `catch` ki jagah tay karti hai ki wo kaunse failures dekh sakta hai.

## Hal tak pahuncho

### Example 1: mana karne wala warden

2 points se shuru karo, stages hain "need 5", "deny 1", "fix 30", "add 4". Pehla desk `short5` throw karta hai. Pehla warden use dekhta hai aur `denied1` throw karta hai. Doosra warden `denied1` dekhta hai aur 30 return karta hai. Aakhri desk 34 deta hai, aur promise fulfil hota hai.

**Kyun ye example?** repair step khud bhi fail ho sakta hai, aur agla repair use usi tarah sambhalta hai.

### Brute force

Flag aur abhi wala error khud rakho, aur har step mein `if` likho. Throw hue errors aur rejected promises ko bhi haath se ek jaisa banana padta hai, jismein galti aasaani se hoti hai.

### Optimal

Promises mein ye do raaste pehle se hain. `Promise.resolve(start)` se shuru karo. Desk ke liye chain ko `chain.then(run)` se badlo; warden ke liye `chain.catch(run)` se. Callback ke andar throw rejection ban jaata hai, returned promise ka wait hota hai, aur doosre raaste ka callback chhod diya jaata hai. Aakhri promise return karo, taaki caller ko pata chale ant kaisa hua. Har stage ke liye ek step ka kaam hai.

## Code likho

Input padho, `runDesks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: saare wardens ko ant mein ek `catch` mein jama karna; tab repair ke baad wale desk kabhi nahi chalte.

**`catch` chain ka ant nahi hai; uske baad chain aage chalti hai.**
