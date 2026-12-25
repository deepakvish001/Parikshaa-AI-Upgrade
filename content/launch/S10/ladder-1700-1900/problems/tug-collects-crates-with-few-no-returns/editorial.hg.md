## Samasya

**At most `k` points of no return use karke runway par khatam hone wali trip me sabse zyada crates lo.**

```text
Input          Output
6 6 1 2        12
1 2 3 4 9 20
4 5
1 2
2 1
2 3
3 4
1 5
4 6
```

Junctions 1 aur 2 ek doosre tak pahunchte hain, to unka koi kharch nahi. Ek drop se junction 5 milta hai, jis par runway hai.

## Samasya samjho

- Junction ke crates ek hi baar gine jaate hain.
- Taxiway tabhi point of no return hai jab wapas kabhi na aa sako.
- Trip runway par khatam honi chahiye, to kuch ameer hisse bekaar hain.

> **Note:** Jo junctions ek doosre tak pahunchte hain unke group ke andar sab free hai.

## Hal tak pahuncho

### Example 1: ek loop aur do exits

Junctions 1, 2 ka loop hai jisme kul 2 crates hain. 2 se ek taxiway junction 3 jaati hai jisme 5 crates aur runway hai, aur 1 se doosri junction 4 jaati hai jisme 8 crates hain par runway nahi. k = 1 par jawab 7 hai.

**Kyun ye example?** Isse dikhta hai ki bada dher bina runway bekaar hai.

### Brute force

Har trip ko junction, visited set aur drops ke state ki tarah try karo. Akele set ke 2^30000 choices hain.

### Optimal

Ek doosre tak pahunchne wale junctions ek block hain, to tug block ke saare crates free le leta hai. Blocks ke beech har taxiway point of no return hai aur koi block dobara nahi milta. Har block ke liye at most `j` drops ka best total rakho: uske crates, plus 0 (agar block me runway hai) aur agle block ki `j - 1` wali value me se bada. Tarjan ka method blocks aise kram me deta hai ki har agla block pehle ban chuka hota hai.

## Code likho

Input padho, `mostCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tug-collects-crates-with-few-n-run]]

Time complexity O(k · (n + m)) hai aur extra space O(k · n + m) hai.

Aam galti: loop ke andar ki taxiways ko bhi drop ginna.

**Pehle loops ko sikodo, phir graph me cycle nahi aur DP chal jaata hai.**
