## Samasya

**Har parcel ke liye w se upar wala pehla weight nikalo jiske base 3 digits -1, 0, 1 kisi gum position ko use na karein.**

```text
Input   Output
1 2     3
0       12
2 10
```

1 gum hai, to sirf 3 ke multiples tul sakte hain. Isliye 2 upar 3 tak aur 10 upar 12 tak jaata hai.

## Samasya samjho

- Digit 1 matlab weight right palde par, -1 matlab left palde par, 0 matlab shelf par.
- Gum exponent matlab wo digit 0 hona chahiye.
- `w` 10^15 tak hai, yaani lagbhag 33 digits.

> **Note:** Digits -1, 0, 1 se har poore number ka ek hi form hai.

## Hal tak pahuncho

### Example 1: do gum weights aur ek carry

3 aur 9 gum karo aur w = 2 = 3 - 1 lo. Position 1 kharab hai aur uska digit 1 hai, to upar jaana padega. Position 2 gum hai, isliye position 3 yaani weight 27 badhao. Free position 0 ko -1 karo. Jawab 26 hai.

**Kyun ye example?** Isme gum weight ke upar se kudna dikhta hai, aur neeche ke digits -1 kyun hote hain.

### Brute force

w, w+1, w+2 ek-ek karke check karo. Bade weights gum hon to agla sahi value lagbhag 10^14 door ho sakta hai.

### Optimal

Sabse unchi gum position i dhoondo jiska digit non-zero hai. i ke upar ke digits pehle se theek hain. Agar i par digit -1 hai, to use 0 karne se upar sab wahi rehta hai aur ye sabse chhota badlav hai. Agar 1 hai, to 0 tak sirf kisi upar wali position ko badhakar pahunch sakte hain: i ke upar sabse neechi p lo jo gum na ho aur digit 1 se kam ho, aur 1 jodo. Neechi p chhota x deti hai, kyunki upar ke digits same rehte hain. p ke neeche har free digit -1 aur har gum digit 0 karo. Neeche ke saare digits milkar 3^p se chhote hain, isliye x phir bhi kam se kam w hai.

## Code likho

Input padho, `nextWeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-balance-with-lost-weight-run]]

Time complexity O(t · log w) hai aur extra space O(log w) hai.

Aam galti: p badhane ke baad neeche ke digits 0 karna. Weight valid hai, par sabse chhota nahi.

**Agla valid number chahiye to ek digit ko jitni neeche ho sake utni position par badhao aur uske neeche sab minimum karo.**
