## Samasya

**Har query ke liye a se b ke raaste par, safar ke kram me, ek fasal ka k-wa gate batao.**

```text
Input           Output
7 5             2
1 1 2 2 3 3     1
2 1 1 1 2 1 3   3
4 6 1 2         5
4 6 2 1         -1
6 4 1 2
5 5 2 1
4 6 1 5
```

4 se 6 ka raasta 4, 2, 1 chadhta hai aur phir 3, 6 utarta hai. Fasal 1 gates 4, 2, 3, 6 par hai, to doosra 2 hai.

## Samasya samjho

- `crop[i]` wo fasal hai jise gate `i` paani deta hai.
- Dono sire wale gates raaste me gine jaate hain.
- Kram maayne rakhta hai: `a` aur `b` badalne se k-wa gate badal jaata hai.

> **Note:** Queries ke beech kuch nahi badalta, isliye update wali structure ki zaroorat nahi. Sorted lists kaafi hain.

## Hal tak pahuncho

### Example 1: mudne wala raasta

Gates 1, 2, 3 ek ke neeche ek lo, aur gate 4 bhi gate 1 ke neeche. Sab fasal 5 wale hain. 3 se 4 tak kram 3, 2, 1, 4 hai, to teesra gate 1 hai. 4 se 3 tak kram 4, 1, 2, 3 hai, to teesra 2 hai.

**Kyun ye example?** Ek hi raaste ke do jawab hain, isliye disha yaad rakhni padti hai.

### Brute force

Raasta likho aur filter karo. Raaste me 30000 gates ho sakte hain aur 20000 queries hain, bahut slow.

### Optimal

Gates ko aise number do ki har heavy chain ke numbers lagataar hon. Tab raasta numbers ke kuch blocks hai. Har fasal ke gates ke numbers badhte kram me rakho. Ek block ke andar fasal c ke gates us list ka ek slice hain, jo do binary search se milta hai. Blocks ko safar ke kram me dekho: slice me k se kam gates hon to uska size k se ghata kar aage badho. Warna jawab isi slice me hai. Chadhte waqt safar bade number se chhote ki taraf hota hai, to k-wa gate aakhir se lo. Utarne wale blocks neeche se pehle mile the, to unhe ulta karo.

## Code likho

Input padho, `kthGates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-field-of-crop-on-canal-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: har block ko chhote sire se padhna.

**Path kuch ordered ranges hai; har value ki sorted list bina segment tree ke ranges ka jawab de deti hai.**
