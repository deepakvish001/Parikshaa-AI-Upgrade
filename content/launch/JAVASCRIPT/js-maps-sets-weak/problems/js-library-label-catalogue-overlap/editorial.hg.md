## Samasya

**Catalogue dono dishaon mein copies tag, hataaye aur overlap jaldi kaise gine?**

```text
Input             Output
3 8               yes
gita gita atlas   yes
T 1 7             yes
T 2 7             no
T 2 9             1 1 2
T 1 7             1
C 7 9             2
S 1 2             0 1 1
W 2
C 7 9
```

Label 7 copies 1 aur 2 par hai, label 9 copy 2 par. To ek copy par dono, ek par sirf 7, aur do par kam se kam ek. Copy 2 withdraw karne se wo dono labels se hatti hai.

## Samasya samjho

- Copy apne object se pehchani jaati hai, title se nahi.
- Har badlaav dono dishaon mein hona chahiye.
- `compare` ko sirf ek count chahiye; baaki sizes se aate hain.

> **Note:** bina copies wala label khali set jaisa chalna chahiye.

## Hal tak pahuncho

### Example 1: ek chhota aur ek bada label

Label 1, 5 copies par hai aur label 2 unme se ek par. Label 2 ke set par chalo: ek copy, label 1 ke paas wo hai, to both 1. Sirf 1 wale 5 − 1 = 4, aur either 5 + 1 − 1 = 5.

**Kyun ye example?** kaam ek step ka tha, paanch ka nahi.

### Brute force

Saare (copy, label) pairs ki list rakho aur har sawaal par filter karo. Sahi aur chhota, par 60000 commands mein har ek hazaaron pairs padhe to arbon steps lagte hain.

### Optimal

`label -> Set of copies` aur `copy -> Set of labels` rakho. Tag aur untag dono sets badalte hain. Withdraw ek copy ke labels par chal kar har ek untag karta hai; JavaScript mein Set par chalte hue delete karna safe hai, walk chalti rehti hai. Overlap ke liye chhote set par chalo. Phir `onlyA = |A| − both` aur `either = |A| + |B| − both`.

## Code likho

Ek `Catalogue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) to tag, O(size of the smaller set) to compare hai aur extra space O(n + tags) hai.

Aam galti: jo set pehle bola gaya usi par chalna, jo chhote tests mein theek aur bada label pehle aaye to bahut slow.

**Dono taraf point karo, dono saath badlo, aur hamesha chhote set par chalo.**
