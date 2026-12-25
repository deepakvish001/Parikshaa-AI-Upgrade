## Samasya

**Search tree ke numbers badhte kram me, ek call me ek, kam memory ke saath padho.**

```text
Input         Output
4 6           1
20 2 3        10
10 0 4        15
30 0 0        1
15 0 0        20
h n n h n n   30
```

Sabse chhota number 10 hai, phir uska right child 15, phir root 20, phir 30.

## Samasya samjho

- `n` agla number maangta hai aur `h` poochta hai ki koi baaki hai ya nahi.
- Tree har node ke children se diya hai, aur node 1 root hai.
- Saare numbers padhne ke baad `n` -1 deta hai.

> **Note:** Is idea ki memory seema tree ki height hai, size nahi, isliye saare numbers ki list wala jawab interviewer ko nahi chahiye.

## Hal tak pahuncho

### Example 1: root 8, uske children 3 aur 11, aur 11 ka left child 9

Shuru me stack me 8 aur 3 hain. Pehla read 3 deta hai. Doosra 8 deta hai, phir right side se 11 aur 9 push hote hain. Agle reads 9 aur phir 11 dete hain.

**Kyun ye example?** Root ke right child ka apna left child hai, jise usse pehle nikalna hai.

### Brute force

Saare numbers ikattha karo, sort karo aur pointer chalao. Aasaan aur tez hai, par saare `n` numbers rakhta hai, jabki tree usse bahut kam gehra ho sakta hai.

### Optimal

In-order traversal left, node, right ke kram me chalta hai. Recursion ko beech me rok nahi sakte, par uska stack khud rakh sakte hain. Root push karo aur left chalte jao. Top sabse chhota bina padha node hai. Use pop karne ke baad agle numbers uske right subtree me hain, to us subtree ka left raasta push karo. Har node ek baar aata aur jata hai, to saare reads milkar `O(n)` hain, aur stack me ek raaste se zyada kabhi nahi hota.

## Code likho

Ek `BookCursor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-search-tree-one-at-a-t-run]]

Time complexity O(n + q) hai aur extra space O(height) hai.

Aam galti: sirf right child push karna aur usse left jana bhool jana.

**Recursion ko rokna ho to uska stack khud rakho.**
