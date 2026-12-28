## Samasya

**Tay kram ke chaar sawaalon se training log ki pehli kharaabi ka naam do, aur uska number bhi.**

```text
Input                   Output
5                       healthy 5
6 3                     broken 2
8 5 3 2 1.5 1.2         runaway 1
6 2                     bouncing 5
8 5 nan 4 inf 3         stuck 2
5 2
4 3 3 6 9
7 2
10 6 9 5 8 4 7
6 2
10 8 7.02 7.01 7 7.03
```

Run 5 stuck hai: aakhri loss 7.03, 10 ke aadhe se upar hai, aakhri do losses mein 0.03 ka farq hai, aur flat hissa peeche step 2 tak jaata hai.

## Samasya samjho

- Pehla haan faisla karta hai; baad ke sawaal nahi poochhe jaate.
- Samtal tukda na upar hai na neeche, isliye usse turn nahi banta.
- `window` tay karta hai ki run stuck hai ya nahi, ye nahi ki hissa kahan se shuru hota hai.

> **Note:** Har naam ek ilaaj batata hai. Broken aur runaway runs ko chhota rate chahiye, bouncing ko bhi, par stuck run ko shayad bada rate ya behtar shuruaat chahiye.

## Hal tak pahuncho

### Example 1: chhe steps ki run

Losses 10, 9, 9.5, 9.45, 9.5, 9.48, window 3. Sab finite hain, aur 9.48, 10 se neeche hai. Badlaav −1, +0.5, −0.05, +0.05, −0.02 hain: 4 inner steps mein 4 turns. Run bouncing hai, number 4, jabki wo ant mein flat bhi hai.

**Kyun ye example?** Yahan do jawab haan hote, aur kram teesre sawaal ko chunta hai.

### Brute force

Har sawaal ke liye loops, aur stuck run mein har shuruaat ke liye naye sire se dekhna: 50,000 steps par ek billion baar tak.

### Optimal

Pehle finite jaancho, kyunki nan ke saath har tulna false hai. Turns badlaav ke signs se gino: product 0 se kam ho to turn hai. Flat hisse ke liye ant se chalo aur ab tak ka sabse bada aur sabse chhota loss rakho. Unka farq kabhi ghatta nahi, isliye jin steps par wo seema se kam hai wo ant mein ek hi block banate hain, aur uski length shuruaat bata deti hai.

## Code likho

Input padho, `diagnose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Sirf nan jaanchna. Jo loss overflow ho gaya wo `inf` hai, aur wo nan nahi hai.

**Kram se poochho, pehle haan par ruko.**
