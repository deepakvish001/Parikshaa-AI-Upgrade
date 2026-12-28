## Samasya

**Ek shared cache mein alag alag lambai ki kai chats ka ek decoding step karo, aur ruki hui chats ko mat chhedo.**

```text
Input         Output
1             3 4.500000
2 1 1 3       4 3.750000
1
2
6
0
1
1
1
1 2 0 1 2
3 1 2 2 1 0
```

Chat 1 mein 1 se 3 slots hote hain aur chat 2 mein 3 se 4. Weights barabar hain, isliye har output us row ke asli slots ka mean hai, aur kachre ka kuch bhi usmein nahi.

## Samasya samjho

- Nayi key pehle likhi jaati hai, isliye token khud par bhi attend karta hai.
- `lens` har row mein alag hai, isliye likhne ki jagah aur chhupa hissa bhi alag hai.
- Ruki hui row zeros deti hai, aur uska cache nahi badalta.

> **Note:** Slot ko softmax se pehle chhupana hai. Baad mein uska weight 0 karne se sum 1 se kam reh jaata hai.

## Hal tak pahuncho

### Example 1: lambai 1 aur 3 ki do chats

Maan lo dono chal rahi hain. Nayi keys row 1 ke slot 1 aur row 2 ke slot 3 mein jaati hain. Ab lambai 2 aur 4 hai, isliye dono rows ke 4 slots padhte hain. Row 1 mein slots 2 aur 3 kachra hain aur unhe minus infinity milta hai; row 2 mein chaaron asli hain.

**Kyun ye example?** True aur false ki ek table rows par loop ki jagah le leti hai.

### Brute force

Har chat ko akele lo aur slots, heads aur numbers par jodo. 200 chats, 100 steps aur sainkdon slots par ye croreon products hain: plain Python mein bahut dheema.

### Optimal

Active rows ke numbers lo. Index arrays `rows` aur `lens[rows]` ke pair se likho, phir in lambaiyon ko badhao. Cache ko sabse lambi active row par kaato. Rows, slots, heads, width mein reshape karo aur heads ko aage lao, taaki ek matrix product saari rows aur heads ke scores de. Har lambai ke aage ke slots chhupao, sabse bada score ghata kar softmax lo, values milao, heads jodo aur `Wo` se multiply karo.

## Code likho

Input padho, `one_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(active rows * T * d) a step, in array form hai aur extra space O(active rows * T * d) hai.

Aam galti: Saari nayi keys ek hi common slot mein likhna. Prompts barabar lambe hon to ye chalta hai, aur alag hote hi chupchaap galat ho jaata hai.

**Har row ka apna ant hai: wahin likho, aur uske aage ka sab chhupao.**
