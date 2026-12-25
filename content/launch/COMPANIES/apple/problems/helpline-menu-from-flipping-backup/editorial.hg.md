## Samasya

**Do lists se menu dobara banao aur level dar level print karo.**

```text
Input         Output
6             1 2 3 4 5 6
1 2 5 4 3 6
4 2 5 1 3 6
```

Save list 1 se shuru hoti hai, jo sideways list me chauthi jagah hai, to 4 2 5 uske left me aur 3 6 right me hain. Level 0 par left pehle. Screen 2 level 1 par hai, to uski right side pehle save hoti.

## Samasya samjho

- Dono lists me wahi screens hain.
- Sideways list ka kram kabhi nahi badalta.
- Sirf save list level par depend karti hai.

> **Note:** Aam preorder wala solution yahan galat tree deta hai, kyunki aadhe levels ulte likhe gaye hain.

## Hal tak pahuncho

### Example 1: ek root jiska ek hi bada child hai

Save list 1 2 4 3 aur sideways list 3 2 4 1 lo. Root 1 sideways me aakhri hai, to sab left me hai. Screen 2 level 1 par hai, isliye pehle right wali 4 save hui, phir left wali 3. Levels 1, phir 2, phir 3 4 hain.

**Kyun ye example?** Isse dikhta hai ki isi menu ki save list aam preorder se alag hai.

### Brute force

Dono lists ko recursion se kaato aur har root ko scan karke dhoondho. Lambi chain par ye quadratic ho jaata hai, arbon steps.

### Optimal

Sideways list me har screen ki jagah likh lo. Sideways list ka ek hissa ek subtree hai; save list ki agli screen uska top hai. Uski jagah hisse ko left aur right me kaat-ti hai. Even level par left pehle banao, odd level par right pehle, doosre hisse ko stack par pehle daal kar. Phir bane hue tree ko level dar level chalo.

## Code likho

Input padho, `restoreMenu` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helpline-menu-from-flipping-ba-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: odd level par bhi dono sides ko aam kram me rakhna.

**Inorder size deta hai; level sirf ye tay karta hai ki kaun sa hissa pehle padha jaaye.**
