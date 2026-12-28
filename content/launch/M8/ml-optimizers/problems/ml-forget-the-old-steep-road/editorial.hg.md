## Samasya

**Squares ke fading average ke saath steps chalao aur batao ki har rate kis step se apni calm value ke paas tika rehta hai.**

```text
Input                    Output
1                        -0.52006865 -0.12251443 -0.73980691
7 3 0.1 0.5 0.1 2 0.45   7 3 0
0.0 0.0 0.0
1.0 2.0 1.0
1.0 -2.0 1.0
8.0 2.0 1.0
1.0 -2.0 1.0
1.0 2.0 1.0
1.0 -2.0 1.0
1.0 2.0 9.0
```

Weight 1 ko step 3 par 8 milta hai aur step 7 par uska rate calm rate ke 0.45 se upar wapas aata hai. Weight 3 ko 9 aakhri step mein milta hai, isliye uske paas sambhalne ka waqt nahi hai.

## Samasya samjho

- Steps 1 se gine jaate hain, aur `calm` bhi ek step hai.
- Up ka matlab hai ant tak har step par calm rate ka kam se kam `share` guna.
- `0` us rate ke liye hai jo step `T` par bhi neeche hai.

> **Note:** Average 0 se shuru hota hai, isliye sabse pehle ke rates jitne hone chahiye usse bade hote hain. Is problem mein unhe aise hi chhoda gaya hai.

## Hal tak pahuncho

### Example 1: ek jhatka aur shaant steps

`keep` 0.5, gradients 2, 2, 10, 2, 2. Average 2, 3, 51.5, 27.75, 15.875 hota hai. `eps` bahut chhota ho to step 5 ka rate 3 / 15.875 ka root hai, yaani step 2 ke rate ka 0.43.

**Kyun ye example?** 10 ka square har step par aadha hota hai, aur uske peeche rate ko chadhte dekh sakte ho.

### Brute force

Saare rates store karo aur har step ko shuruaat maan kar dekho. Ye steps ki ginti mein quadratic hai.

### Optimal

Saare weights ka average ek array mein saath rakho. Step `calm` ho jaaye to uske rates ka `share` guna goal ban jaata hai. Uske baad jab bhi rate goal se neeche ho, is step ko aakhri low step likh do. Jawab ek step baad hai, ya 0 agar aakhri low step `T` hai.

## Code likho

Input padho, `fading_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * d) hai aur extra space O(d) hai.

Aam galti: Pehla up step return kar dena. Doosra khada hissa aaye to rate phir girta hai, aur `calm` ke theek baad rate girne se pehle bhi up ho sakta hai.

**Mitne wali memory khadi sadak par dheemi hoti hai aur uske baad phir tez ho jaati hai.**
