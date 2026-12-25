## Samasya

**Sorted list se height-balanced search tree banao aur uska preorder print karo.**

```text
Input            Output
5                30 20 10 50 40
10 20 30 40 50
```

5 numbers me beech wala 30 root hai. Dono taraf do do number bachte hain, aur har jodi height 2 ka chhota tree banati hai.

## Samasya samjho

- Balanced matlab har node par, sirf root par nahi.
- Search tree ka preorder uski shape poori tarah tay kar deta hai.
- Kai trees sahi ho sakte hain, jaise 2 numbers ke saath.

> **Note:** List me seedha beech tak kood nahi sakte. Har subtree ke liye dobara chal kar jaana extra kaam hai.

## Hal tak pahuncho

### Example 1: even ginti

1, 2, 3, 4, 5, 6 lo. Beech ke niyam se 4 upar jaata hai. Left group 1, 2, 3 hai, to 2 uska root hai aur neeche 1 aur 3. Right group 5, 6 hai, to 6 root hai aur 5 uska left child. Preorder 4, 2, 1, 3, 6, 5 hai.

**Kyun ye example?** Even ginti me dono taraf ke size me ek ka fark hota hai, phir bhi tree balanced hai.

### Brute force

List ko array me copy karo aur beech chunte jao, har aadhe ko phir copy karte hue. Ismein n log n copying hoti hai aur data ki doosri copy chahiye.

### Optimal

Shape sizes se tay hoti hai, isliye pehle nodes gino. k numbers ke group me k/2 left ko do aur baaki, root hata kar, right ko. Pehle left group banao. Wo list se theek apne numbers kha leta hai, to pointer ab root par khada hai. Use padho, aage badho, aur right group banao. Har node ek hi baar chhua jaata hai, aur 100000 numbers par recursion sirf karib 17 deep hai. Har node ki preorder position sizes se pata hai, to tree store karne ki zaroorat nahi.

## Code likho

Input padho, `balancedPreorder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-balanced-p-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf root balance karna aur dono aadhon ko chain chhod dena.

**Data sorted kram me aaye to tree inorder me banao.**
