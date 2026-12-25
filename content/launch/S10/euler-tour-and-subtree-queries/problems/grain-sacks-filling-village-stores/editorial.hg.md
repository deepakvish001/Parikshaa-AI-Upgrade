## Samasya

**Subtree ke tay chakkar me godaam bharo, ek-ek godaam khaali hone do, aur subtree total batao.**

```text
Input     Output
4 6       5
1 1 2     5
2 3 4 2   8
1 1 7
2 2
3 2
1 1 4
2 2
2 1
```

Gaon 1 se chakkar 1, 2, 4, 3 hai. 7 boriyon ke baad gaon 3 khaali hai. Gaon 2 khaali karne se uski 3 boriyan hat-ti hain, aur agli 4 boriyan pehle wahin jaati hain kyunki gaon 1 bhara hai.

## Samasya samjho

- Round apne start gaon ke subtree ke andar hi rehta hai.
- Bhare godaam kuch nahi lete, par round unke aage jaata hai.
- Event 3 sirf ek godaam khaali karta hai.

> **Note:** Round gaon-gaon chalne par bahut saare bhare godaam dekhne padte hain jahan kuch nahi hota.

## Hal tak pahuncho

### Example 1: beech ka khaali kiya godaam

Line 1, 2, 3 lo, har capacity 1. 9 boriyon ka round teeno bharta hai aur 6 wapas jaati hain. Godaam 2 khaali hota hai. Gaon 1 se 1 bori ka round gaon 1 ko chhodkar gaon 2 me utarta hai.

**Kyun ye example?** Agli khuli jagah agli jagah nahi hoti, yahi poori mushkil hai.

### Brute force

Har round aur har report gaon-gaon chalao. 30000 gaon aur 30000 events par ye karib 900 million steps hain.

### Optimal

Gaon ko chakkar ke kram me number do. Ab har subtree ek block hai, aur v se round us block ko baayen se daayen dekhta hai. Ek Fenwick tree rakho jisme har jagah wale godaam ka 1 ho. Position p par ya uske baad ki agli khuli jagah k-th khuli jagah hai, jahan k, p se pehle ki khuli jagahon se ek zyada hai. Round kuch godaam poore bharta hai, jo band ho jaate hain, aur zyada se zyada ek adhoora. Har band hone ke peechhe pehle ka ek khulna hai, aur khulne zyada se zyada n + q hain. Reports ke liye doosra Fenwick tree boriyan rakhta hai.

## Code likho

Input padho, `storeTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grain-sacks-filling-village-st-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: adhoore bhare godaam ko band kar dena.

**Jab bhari jagahon ko dekhna hi nahi, to khuli jagahon par koodo aur khulne gino.**
