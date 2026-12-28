## Samasya

**Pilots par loss ka niyam fit karo, phir sabse kam predicted loss wala allowed plan chuno.**

```text
Input              Output
2                  2 2.300000000 0.000000000
4 4 0.5 0.5        0 0.000000000 0.000000000
6e12 1e6 1 1.6e8
1e4 1e4 5
1e6 1e4 4.1
1e4 1e6 3.2
1e6 1e6 2.3
5e5 2e6
1e6 1e6
4e6 2.5e5
1e7 1e7
3 2 0.5 0.5
6e12 1e6 1 1.6e8
1e4 1e4 5
1e6 1e4 4.1
1e4 1e6 3.2
1e8 1e4
2e7 1e5
```

Chaaron pilots theek E = 2, A = 100, B = 200 par hain. Plans mein pehla lab ki ijaazat se zyada tokens maangta hai aur aakhri sau guna flops; bache do mein doosra 2.3 predict karta hai.

## Samasya samjho

- `R · U` ek run ke zyada se zyada tokens hain; kam padhne wala plan theek hai.
- Barabari par limit poori maani jaati hai.
- Fit ki galti plans par depend nahi karti; koi plan allowed na ho tab bhi use print karo.

> **Note:** Tay powers ke saath niyam apne unknowns mein linear hai; sirf powers fit ko mushkil banatin.

## Hal tak pahuncho

### Example 1: ek budget ke do plans

Niyam $2 + 100 / \sqrt{N} + 200 / \sqrt{D}$, flops 6e12. Plan (5e5, 2e6) 2 + 0.141 + 0.141 = 2.283 deta hai aur plan (1e6, 1e6) 2.3. 4e6 tokens padhne ki ijaazat ho to pehla jeetta hai; sirf 1e6 ho to sirf doosra allowed hai.

**Kyun ye example?** Ye dikhata hai ki data ki limit niyam ka sabse pasandida plan chheen sakti hai.

### Brute force

3 columns par normal equations, haath se hal, phir plans par loop. Ye bhi O(k + p) hai aur yahan chal jaata hai, par columns ke size bahut alag hon to normal equations digits kho deti hain.

### Optimal

Columns 1, $N^{-\alpha}$ aur $D^{-\beta}$ banao aur least squares chalao; fit ki values se galti milti hai. Plans ke liye wahi columns banao aur ek baar multiply karo. Teeno limits ko boolean arrays banao, and se jodo, jo plan allowed nahi wahan infinity rakho, aur sabse chhoti value ka pehla index lo.

## Code likho

Input padho, `pick_plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + p) hai aur extra space O(k + p) hai.

Aam galti: Floor E ko chhod dena. Tab niyam sochta hai ki bada model hamesha zero loss ke paas pahunchega.

**Pilots par ek baar fit karo, saare plans ek product mein predict karo, aur limits tay karein ki kaun gine jaayein.**
