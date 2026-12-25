## Samasya

**List ke front, back ya kisi jagah par naya node kaise daalte hain?**

```text
Input   Output
3       7 7
B 7     3 7
F 3     3 9
B 9     3 7 9
```

Pehle 7 aata hai, to wahi front aur back hai. 3 front par aata hai, aur 9 back par judta hai, to 3, 7, 9 banta hai.

## Samasya samjho

- Jagah front se 1 se gini jaati hai.
- Ant ke aage wali jagah galti nahi hai: wo sabse peeche jaata hai.

> **Note:** har function head return karta hai, kyunki arrival use badal sakta hai.

## Hal tak pahuncho

### Example 1: har ek ka ek

Khali se shuru karo. `push_back` 5 se 5 banta hai. `push_front` 2 se 2, 5. `insert_at` mein `k = 2` aur token 8 ho to walk jagah 1 wale node, yaani 2, par rukta hai; naya node 5 ko point karta hai aur 2 naye node ko: 2, 8, 5. `insert_at` mein `k = 1` aur token 6 se 6, 2, 8, 5.

**Kyun ye example?** isme teeno functions aur `insert_at` ke dono cases aa jaate hain.

### Brute force

Sirf head rakho aur jab jagah ya ant chahiye tab chain chalo. 2000 arrivals mein ye kuch hi million steps hain.

### Optimal

Front aasaan hai: naya node purane head ko point kare aur khud head ban jaaye. Back ke liye us node tak jao jiska `next` `NULL` hai. Jagah `k` ke liye pehle `k == 1` aur khali list sambhalo, kyunki wahan naye node se pehle koi node nahi. Warna jagah `k - 1` tak chalo, par aakhri node se aage kabhi nahi, taaki bada `k` ant par ruke. Phir pehle naye node ka link lagao aur baad mein purana link badlo.

## Code likho

Input padho, `insert_at` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: naye node mein purana `p->next` copy karne se pehle `p->next = fresh` likh dena, jisse baaki line kho jaati hai.

**Insert karte waqt pehle naye node ko aage jodo, phir list ko usse jodo.**
