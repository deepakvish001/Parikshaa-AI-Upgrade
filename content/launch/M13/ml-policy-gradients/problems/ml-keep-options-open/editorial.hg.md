## Samasya

**Batao ki Ludo player ki choices average mein kitni khuli hain, aur bonus har score ko kaise kheenchta hai.**

```text
Input   Output
1       0.58220311
1 3 1   0.19661193 -0.19661193 0.00000000
0 1 5
1 1 0
```

Sirf gotiyan 0 aur 1 chal sakti hain, chances 0.2689 aur 0.7311. Entropy 0.5822 hai, aur bonus 0.1966 khinchav goti 1 se goti 0 ko deta hai.

## Samasya samjho

- Illegal goti ka score bilkul maayne nahi rakhna chahiye, kitna bhi bada ho.
- Majboori wali chaal entropy 0 ke saath gini jaati hai, pass hua turn nahi.
- Khinchav ek ek turn ke hain aur `n` se bhaag nahi hote.

> **Note:** Ek turn ke khinchav ka sum 0 hai. Khulepan ka bonus sirf chance ko ek goti se doosri ko deta hai.

## Hal tak pahuncho

### Example 1: teen gotiyan

Chances 0.5, 0.25, 0.25. Logs -0.693, -1.386, -1.386 hain, isliye entropy 1.040. Pehli par khinchav -0.5 · (-0.693 + 1.040) = -0.173, baaki dono par -0.25 · (-1.386 + 1.040) = 0.087.

**Kyun ye example?** Isse dikhta hai ki aage wali goti neeche jaati hai aur baaki dono aadhi aadhi upar uthti hain.

### Brute force

Entropy ke har term ka har score ke hisaab se derivative lo: har turn mein `k` scores ke liye `k` terms, dheeme loops mein.

### Optimal

Score $c$ badhane par $\log \pi_j$ ka badlaav $j = c$ ke liye 1 hai, minus $\pi_c$. Entropy mein rakhne par sums simat kar minus chance guna (log chance plus entropy) ban jaate hain. Numbers ke liye: illegal scores minus infinity bante hain, row ka sabse bada score `exp` se pehle ghatta hai, aur log chances antar hote hain, taiyaar chance ka log kabhi nahi. Illegal gotiyon ka log 0 rakho, taaki 0 guna infinity kabhi na aaye, aur pass hue turns ko shuru mein hi alag karo.

## Code likho

Input padho, `openness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Illegal gotiyon ke liye -100 jaisa "bahut chhota" score likhna. Agar saare legal scores -500 ke paas hon, to wahi row ka sabse bada score hai.

**Mana hai matlab minus infinity, sirf chhota nahi.**
