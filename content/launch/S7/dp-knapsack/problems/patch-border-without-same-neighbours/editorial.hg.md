## Samasya

**Theek `L` lambai ki ordered patch sequences gino jisme padosi ek jaise na hon.**

```text
Input   Output
2 5     1
1 2
```

Tarahon ko baari baari aana hai. 1 se shuru karo to 1, 3, 4, 6 bante hain aur 5 chhoot jaata hai. 2 se shuru karo to 2, 3, 5, yaani ek border.

## Samasya samjho

- `len[i]` tarah `i` ki lambai hai.
- Wahi numbers doosre kram me doosra border hai.
- Ginti modulo `1000000007` print hoti hai.

> **Note:** Aage kya aa sakta hai, ye aakhri patch par tika hai.

## Hal tak pahuncho

### Example 1: teen tarah, ek lambi

Lambai 1, 1, 2 aur L = 2 lo. Lamba patch akela ek border hai. Do chhoti tarah dono kram me lag sakti hain, to do aur. Ek chhoti tarah do baar allowed nahi. Jawab 3.

**Kyun ye example?** Isme dono jaal hain: kram gina jaata hai, repeat nahi.

### Brute force

Har border ek ek patch se badhao aur aakhri tarah chhodo. Borders ki ginti exponential hai, to lambe borders list nahi ho sakte.

### Optimal

`end[t][i]` lambai `t` ke wo borders ginta hai jinka aakhri patch tarah `i` hai. Us patch se pehle `t - len[i]` ka border hai jo kisi aur tarah par khatam hota hai. To value `total[t - len[i]] - end[t - len[i]][i]` hai. `t` agar `len[i]` ke barabar ho, to patch akela hai aur value 1 hai. `total[t]` saari tarahon ka jod hai. Lambai chhoti se badi bharo. Karib das lakh steps.

## Code likho

Input padho, `countBorders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:patch-border-without-same-neig-run]]

Time complexity O(n · L) hai aur extra space O(n · L) hai.

Aam galti: har entry ke liye baaki saari tarahon par loop chalana. Sahi hai par `n` guna mehenga. Aur remainder se pehle modulus jodo, kyunki antar negative ho sakta hai.

**Padosi wala niyam ho to aakhri choice state me daalo.**
