## Samasya

**Us program ko theek karo jo rows ke do sets ke beech cosine ka table banata hai.**

```text
Input            Output
1                1.000000 0.800000
2 2 3            0.000000 0.000000
3.00 4.00 0.00   1
0.00 0.00 0.00
6.00 8.00 0.00
0.00 5.00 0.00
```

Listener (3, 4, 0) aur gaana (6, 8, 0) ek hi disha mein hain, isliye match 1 hai. (0, 5, 0) ke saath ye 20 / 25 = 0.8 hai.

## Samasya samjho

- Table mein har listener ki ek row aur har gaane ka ek column hai.
- Zero wali row ki koi disha nahi, aur uske matches 0 hain.
- Inputs bulane wale ke hain, isliye function unhe sirf padh sakta hai.

> **Note:** Chalne wala program sahi program nahi hota. Cosine 1 se upar ho hi nahi sakta, isliye yahan wahi sabse achha suraag hai.

## Hal tak pahuncho

### Example 1: ek listener khud ke saamne

Ek listener (3, 4) aur ek gaana (3, 4) lo. Column ki lambaiyan 3 aur 4 hain, isliye dono rows (1, 1) banti hain aur match 2 aata hai. Row ki lambai 5 hai, dono rows (0.6, 0.8) banti hain, aur match 1 aata hai.

**Kyun ye example?** Jawab 1 hona hi chahiye, isliye galat axis turant dikh jaata hai.

### Brute force

Listener aur gaane ke har jode ke liye dono lambaiyan dobara nikaalo. Ye sahi hai aur isme axis ki gadbad nahi, par wahi sums kai baar hote hain.

### Optimal

Do galtiyan hain. Lambaiyan columns mein neeche jodi gayi thi, aur `axis=1` har row ki ek deta hai. `keepdims=True` unhe column ki shape mein rakhta hai, isliye division sahi row se milta hai. Aur `/=` bulane wale ke arrays mein likhta tha; saada division naye banata hai. Phir ek matrix product table bhar deta hai.

## Code likho

Input padho, `match_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · k · d) hai aur extra space O((m + k) · d + m · k) hai.

Aam galti: Sirf wahi theek karna jo table mein dikhta hai. Doosri galti tab tak chhupi rehti hai jab tak koi rakhe hue numbers dobara use na kare.

**Har row ki ek lambai, aur jo sirf padhne ko mila hai usme kabhi mat likho.**
