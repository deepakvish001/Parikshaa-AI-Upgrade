Server team ko har server ek baar restart karna hai. Servers `c` clusters me bante hain. Cluster `i` me `s[i]` servers hain, aur har pal unme se kam se kam `h[i]` **chalu rehne** chahiye.

Kaam ek ke baad ek **windows** me hota hai. Ek window me team kuch aise servers chunti hai jo abhi restart nahi hue, unhe saath restart karti hai, aur unke wapas chalu hone tak rukti hai. Har window me do limits hain:

- kul zyada se zyada `k` servers chune jaate hain;
- cluster `i` me zyada se zyada `s[i] - h[i]` servers chune jaate hain.

**Sabse kam kitni windows me har server theek ek baar restart ho jaayega, ye batao.** Agar ye kabhi ho hi nahi sakta, to jawab `-1` hai.

Function `restartWindows(k, clusters)` likho (Python aur C me: `restart_windows`) jo ye number lautaye. Har cluster ek pair `(s, h)` hai.
