Batao preorder list ki kitni entries ke baad wo usi binary tree ki inorder list se takraane lagti hai.

`n` kuen, number `1` se `n`, ek binary tree banate hain: ek **head well**, aur har kuen se zyada se zyada ek branch **left** me aur ek **right** me.

- Asha ne pehle kuan likha, phir left branch ke saare, phir right branch ke saare.
- Bilal ne left branch ke saare, phir wo kuan, phir right branch ke saare likhe.
- Ho sakta hai kuch entries mel na khaayein.

**Sabse chhota `k` batao jiske liye aisa koi tree na ho jiski Bilal wali list yahi ho aur Asha wali list uski pehli `k` entries se shuru ho.** Koi tree dono poori lists me fit ho to jawab `0` hai.

Function `firstClash(first, second)` likho (Python aur C me: `first_clash`).
