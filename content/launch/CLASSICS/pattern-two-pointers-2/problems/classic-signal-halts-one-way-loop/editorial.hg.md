## Samasya

**Batao ki kya koi starting halt ek se zyada halts wale aise loop tak le jaata hai jiske saare boards ka sign ek ho.**

```text
Input          Output
1              YES
6
1 1 -2 2 3 4
```

Halt 3 ka board `+2` halt 5 par le jaata hai, aur halt 5 ka board `+4` paanch me chaar jod kar nau, yaani phir halt 3 par. Dono boards positive hain aur do halts hain, to jawab `YES` hai.

## Samasya samjho

- Halt `i` se move `(i + s) mod n` hai, negative `s` ke liye bhi.
- Khud par bhejne wala halt ek lambai ka loop hai, wo nahi gina jaata.
- Loop tak pahunchne se pehle kisi bhi sign ki tail ho sakti hai.

> **Note:** C, C++, Java aur JavaScript me negative number ka seedha remainder negative hota hai, isliye use karne se pehle `n` jodo.

## Hal tak pahuncho

### Example 1: teen halts

Boards 1, 1, -2 lo. Halt 0 se trolley 1 par, phir 2 par jaati hai. Halt 2 ka board negative hai aur halt 0 par bhejta hai, par sign alag hai, to walk toot jaati hai. Har walk aise hi tootti hai, to jawab NO hai.

**Kyun ye example?** Trolley halt 0 par laut to aati hai, par mud kar. Isse dikhta hai ki sirf lautna kaafi nahi.

### Brute force

Har halt se visit kiye halts likhte jao jab tak koi repeat na ho, phir loop check karo. 100000 halts par ye karib 5 billion steps leta hai.

### Optimal

Har halt ka ek hi agla halt hai, to walk kisi loop me khatam hoti hai. Slow aur fast pointer chalao jo ek aur do boards badhte hain. Sign badalna ya khud par jaana dead end mano. Agar dono milein to loop achha hai. Agar walk mar jaaye to us par koi halt achhe loop tak nahi pahunchta, to unhe 0 karo aur dobara mat chalo. Har halt kuch hi baar chalta hai, aur extra array nahi chahiye.

## Code likho

Input padho, `hasOneWayLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-signal-halts-one-way-l-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sign check ya ek lambai wala loop bhool jaana. Dono se wo YES aata hai jo NO hona chahiye.

**Jab har cell ka ek hi agla step ho, to slow aur fast pointer bina extra memory ke loop dhoondh lete hain.**
