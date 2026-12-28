## Samasya

**Har head ke liye pichhle word, khud aur pehle word par mean weight nikalo, mean entropy nikalo, aur jo niyam pehle sahi ho usse naam do.**

```text
Input             Output
1                 previous 0.360964
2 4               spread 2.000000
1000 0 0 0
500 500 0 0
0 800 200 0
0 0 1000 0
250 250 250 250
250 250 250 250
250 250 250 250
250 250 250 250
```

Head 0 pehli line hi 0.9 se paar kar leta hai. Head 1 har aadat ko sirf 0.25 deta hai, isliye list line 4 tak jaati hai, jahan 2 bits kaafi hain.

## Samasya samjho

- Row ek listener hai aur uska jod 1 hai; column ka nahi hota.
- `previous` main diagonal se ek kadam neeche hai, `itself` usi par, `first` column 0 mein.
- List ka kram maayne rakhta hai: aadat spread se pehle aati hai.

> **Note:** Bits mein entropy ko words ki ginti ki tarah padh sakte ho: 2 bits yaani jaise 4 words barabar sune.

## Hal tak pahuncho

### Example 1: ek listener, chaar words mein number 3

Listener 3 ki row 0.1, 0.1, 0.6, 0.2 hai. Pichhle word ko 0.6, khud ko 0.2, pehle word ko 0.1 milta hai. Entropy 0.3322 + 0.3322 + 0.4422 + 0.4644 = 1.5710 bits hai. Spread ki seema 1 hai, phir bhi naam previous hai, kyunki 0.6 list mein pehle aata hai.

**Kyun ye example?** Yahan aadat aur spread dono sahi hain, isliye dikhta hai ki kram kyun zaroori hai.

### Brute force

Har row ko weight-weight karke padho. Kaam utna hi hai, par Python ke dheeme kadmon mein, aur ek row idhar-udhar hona aasaan hai.

### Optimal

i ko 2 se n - 1 tak chalao. Maps ko (i, i - 1) aur (i, i) par padhne se saare heads ke dono diagonals ek saath milte hain, aur row 2 se aage column 0 teesri aadat deta hai. Listeners par mean lo. Entropy ke liye log ke andar 0 ki jagah 1 rakho. Phir list ko kram se dekho.

## Code likho

Input padho, `name_heads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h n^2) hai aur extra space O(h n^2) hai.

Aam galti: Poore diagonals le lena. Listener 1 ke liye pichhla word aur pehla word ek hi hain, aur tab chhote map ka naam uski pehli do rows tay kar deti hain.

**Aadat map mein ek line hai: diagonal ya column.**
