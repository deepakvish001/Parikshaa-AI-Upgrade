## Samasya

**Jo shabd sach mein aaye, unse seekho ki teen models mein kis par kitna bharosa karein.**

```text
Input                    Output
1                        0.800000 0.100000 0.100000
2 1                      16.718508 10.868022
0.4000 0.4000 0.2000
1 0.1000 0.2000 0.4000
3 0.1000 0.0000 0.0000
```

Row 0 apna credit baantti hai aur row 1 teen baar poora model 0 ko deti hai, isliye model 0 ko 4 mein se 3.2 jagah milti hain, yaani weight 0.8.

## Samasya samjho

- `P[i, j]` pehle se nikaali hui probability hai; yahan shabdon ki ginti nahi karni.
- `times[i]` batata hai ki row kitni jagahon ke liye khadi hai.
- Pehla score `start` ka hai, kisi bhi round se pehle.

> **Note:** Weights alag rakhi recipes par seekhe jaate hain. Jin recipes se models bane, un par do shabd wala model perfect dikhta aur saara weight le jaata.

## Hal tak pahuncho

### Example 1: recipe ki do jagah

Weights 0.5, 0.3, 0.2. Row 0.1, 0.5, 0 ke parts 0.05, 0.15, 0 hain, mix 0.2 aur credits 0.25, 0.75, 0. Row 0.2, 0, 0.5 ke parts 0.1, 0, 0.1 hain aur credits 0.5, 0, 0.5. Dono ek ek baar aayi hon to naye weights 0.375, 0.375 aur 0.25 hain.

**Kyun ye example?** Isse dikhta hai ki jahan model ki probability 0 hai wahan use kuch nahi milta, par doosri jagah ki kamai bani rehti hai.

### Brute force

Har round mein rows par loop. 30,000 rows aur 150 rounds par ye plain Python mein 4.5 million rows ka kaam hai, yahan bahut dheema.

### Optimal

Poori 0 wali rows ek baar hatao. Phir `P * w` parts ki table hai, aur uske row sums hi mix hain. Mix ke logs score dete hain. Har row ko uske sum se baanto to credits milte hain, aur `times` ke hisaab se unka average naye weights deta hai.

## Code likho

Input padho, `mix_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M * rounds) hai aur extra space O(M) hai.

Aam galti: Bahar ki rows ko $N$ mein gin lena. Tab credits ka sum $N$ se kam hota hai, aur weights ka sum 1 nahi rehta.

**Model utna hi weight kamaata hai jitna sahi jawab usse aaya.**
