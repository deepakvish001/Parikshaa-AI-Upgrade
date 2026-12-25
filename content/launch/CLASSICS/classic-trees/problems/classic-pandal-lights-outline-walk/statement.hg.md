Diwali par colony ek binary tree ke shape wale frame par lamps lagati hai. Node `1` top par hai. Har node ke lamp par ek number hai. Electrician ko frame ki **outline** par ek wire ghumani hai.

**Outline ke lamp numbers is order me return karo, aur har node sirf ek baar lo.**

1. Top node.
2. **Left edge**, upar se neeche. Ye top ke left child se shuru hota hai. Har node se left child par jaata hai, aur left child na ho to right child par. Leaves is edge ka hissa nahi hain.
3. Poore tree ke saare **leaves**, left se right. Leaf ka koi child nahi hota.
4. **Right edge**, neeche se upar. Ye top ke right child se shuru hota hai. Har node se right child par jaata hai, aur right child na ho to left child par. Leaves is edge ka hissa nahi hain.

Agar top ka left child nahi hai, to left edge khaali hai. Right side par bhi yahi niyam hai. Bina child wala top ek hi baar print hota hai.

Function `treeOutline(val, left, right)` likho (Python aur C me: `tree_outline`).
