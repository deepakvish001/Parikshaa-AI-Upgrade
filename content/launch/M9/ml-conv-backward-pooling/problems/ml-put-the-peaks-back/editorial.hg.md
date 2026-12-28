## Samasya

**Photo ko chhota karo, rakhi values par weight lagao, unhe purani jagah wapas rakho, aur gradient ko poore raaste wapas bhejo.**

```text
Input           Output
1               0.000 15.000 0.000 0.000
1 2 3 2 1 2 4   0.000 0.000 0.000 0.000
1 5 2           0.000 12.000 0.000
3 4 0           0.000 0.000 0.000
2 3             0.000 20.000
1 4 1 1
1 1 1 1
```

Dono windows ek hi canvas pixel par likhti hain, 10 aur phir 15. Sirf 15 dikhta hai, isliye sirf doosri window aur uske weight ko gradient milta hai.

## Samasya samjho

- Jagah photo ki row aur column hai, aur canvas par waise hi chalti hai.
- Canvas par baad wali window pehle wali ki jagah leti hai; kuch joda nahi jaata.
- `dw` ka shape chhoti picture ka hai, `dx` ka shape photo ka.

> **Note:** Saare weights barabar hon to ek hi choti wali windows ek hi number likhti hain, isliye libraries winner ko khula chhod sakti hain. Yahan weights se rule saaf dikhta hai.

## Hal tak pahuncho

### Example 1: ek row, window 2, kadam 1

Row 1 6 2, weights 2 aur 3. Dono windows column 1 ka 6 rakhti hain. Pehli 12 likhti hai, doosri 18, isliye canvas 0 18 0 hai. `gu` = 1 5 1 ho to doosre weight ko 5 · 6 = 30, pixel ko 5 · 3 = 15, aur pehle weight ko 0 milta hai.

**Kyun ye example?** Ye sabse chhota case hai jahan ek number banta hai par kabhi dikhta nahi.

### Brute force

Har window par jao, uske pixels dekho, likho, aur likhne wale ko note karo. 32 by 32 ki window par ye Python mein lagbhag 29 million baar dekhna hai.

### Optimal

Saari windows ko ek saath dekho, window ke andar ki ek ek jagah karke. Winner ko row aur column mein badlo, canvas se bahar wale chhodo, aur har canvas pixel ke liye wahan likhne wali sabse badi window number nikalo. Sirf yahi windows likhti hain, `gu` se apna gradient padhti hain, aur use `dx` ke liye weight se aur `dw` ke liye rakhi value se guna karti hain.

## Code likho

Input padho, `peaks_round_trip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C · Ho · Wo · k^2) hai aur extra space O(C · (H · W + H2 · W2)) hai.

Aam galti: Har yaad rakhi jagah par `gu` padh lena. Jis window ke number ke upar likha gaya, wo kuch nahi badalti, isliye uska gradient 0 hai.

**Gradient sirf usi raaste se lautta hai jis par number sach mein ant tak pahuncha.**
