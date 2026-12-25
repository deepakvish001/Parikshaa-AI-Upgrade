## Samasya

**Plot 1 se plot n tak unchaiyan kabhi na badhein, aur total kharch sabse kam ho.**

```text
Input   Output
3       5
5 3 8
4 4 4
1 1 1
```

Uthana 4 rupaye per cm hai aur kaatna sirf 1, to plot 3 ko 8 se 3 tak kaata jaata hai. Ye 5 cm hai, kharch 5.

## Samasya samjho

- `up_i` plot i par 1 cm mitti daalne ka daam hai, `down_i` 1 cm kaatne ka.
- Aakhri unchaiyan aapas me barabar ho sakti hain.
- Agar unchaiyan pehle se nahi badhti, to jawab 0 hai.

> **Note:** Saare plot ka kharch ek jaisa nahi hai, isliye unhe barabar vote nahi maan sakte. Sirf median wali trick kaafi nahi.

## Hal tak pahuncho

### Example 1: do plot jo upar jaate hain

Unchai 2 aur 6 lo, up costs 1 aur 1 aur down costs 4 aur 4. Dono plot kisi unchai h par khatam honge. Plot 1 ko h tak uthane me h - 2 lagega, aur plot 2 ko h tak kaatne me 4 · (6 - h). h badhne par jod ghatta hai, to h = 6 aur kharch 4.

**Kyun ye example?** Sasti taraf hilti hai. Weights yahi tay karte hain.

### Brute force

Har plot ke liye har unchai try karo aur best kharch rakho jab pehle wale plot neeche na hon. Isme n times unchai ki range lagti hai, yahan lagbhag 5 · 10^10 steps.

### Optimal

f(h) pehle i plot ka sabse sasta kharch maano jab plot i kam se kam h uncha ho. Ye convex, non-decreasing aur seedhe tukdon se bana hai, isliye sirf wo unchaiyan chahiye jahan slope badhta hai aur kitna. Plot i ka kharch a_i se neeche slope `down` se girta hai aur upar slope `up` se badhta hai: yani a_i par up + down weight ka kink, aur door baayi taraf slope -down. h se upar sabhi unchaiyon ka minimum lene se ye girta hissa hat jaata hai: sabse neeche wale points se down weight kaat do. Unchai b se har kata unit a_i - b ka kharch deta hai. Min-heap sabse neeche wala point deta hai, aur point aadha bhi liya ja sakta hai.

## Code likho

Input padho, `levelCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:terrace-plots-fill-or-cut-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aadhe weight ki zaroorat par poora point le lena, ya sirf pichli unchai yaad rakhna aur pehle wale plot kabhi na uthana.

**Convex piecewise linear cost bas weights wale breakpoints ka ek jhola hai.**
