## Samasya

**Har lift ke baad wo blocks gino jo stability kho kar girte hain.**

```text
Input    Output
6 4      1
1 0 4    -1
1 4 8    0
1 8 12   1
2 3 7
2 8 12
3 5 11
5
6
1
2
```

Block 5 uthane par block 6 ka contact 5 se 7 tak rehta hai, uske beech 8 se baayen. To ek block girta hai. Baad ke orders me ek gaya hua block, ek bachne wala aur ek girne wala dikhta hai.

## Samasya samjho

- Support tabhi ginta hai jab overlap ki length positive ho.
- Beech contacts ke span ke andar hona chahiye, kisi block ke theek upar hona zaroori nahi.
- `l + r` ko siron ke double se compare karo, to fractions nahi aate.

> **Note:** Block hatane se kisi doosre block ki madad nahi hoti. To lift ke baad ki final deewar checks ke order par depend nahi karti.

## Hal tak pahuncho

### Example 1: teen posts par ek beam

0 se 9 tak ki beam posts 0 se 1, 4 se 5 aur 8 se 9 par tiki hai. Iska beech 4.5 hai. Beech wali post ke bina span abhi bhi 0 se 9 hai. Sirf daayin post ke bina 0 se 5, theek hai. Beech wali bhi hata do to span 0 se 1 hai aur beam girti hai.

**Kyun ye example?** Result sirf do baahri khade supports se badalta hai.

### Brute force

Har lift ke baad saare blocks ko saare blocks se tab tak check karo jab tak kuch na badle. 30000 blocks aur orders par ye 10^12 steps se bahut zyada hai.

### Optimal

Blocks ko layer aur left end se sort karo. Ek layer ke blocks overlap nahi karte, to right ends bhi sorted hain, aur kisi block ke neeche ya upar wale blocks binary search se mili ek range hain. Block jaane par uske upar ki range ke khade blocks check karo. Har aise block ke left aur right pointer gaye hue supports ke aage khiskao, phir dono sire test karo. Pointers sirf andar jaate hain, aur saari ranges milkar O(n) entries hain.

## Code likho

Input padho, `pullBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-pulls-blocks-from-wall-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: har check par lambi beam ke saare supports scan karna, jo quadratic ban jaata hai.

**Jab support sirf ghat sakta hai, to peeche na jaane wale pointers poore cascade ko sasta bana dete hain.**
