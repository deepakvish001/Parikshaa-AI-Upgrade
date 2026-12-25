Ek post office apne parcels ko linked list me rakhta hai, parcel number ke chhote se bade kram me. Saare numbers alag hain. Chain me search slow hai, isliye postmaster wahi numbers ek **binary search tree** me chahta hai jo **height-balanced** ho: har node par left aur right subtree ki height me zyada se zyada 1 ka fark ho.

**List se aisa tree banao aur uska preorder lautao** (pehle node, phir uska left subtree, phir right subtree). Search tree me left subtree ka har number node se chhota aur right subtree ka har number bada hota hai. Agar ek se zyada tree ban sakte hain to koi bhi ek chalega.

Function `balancedPreorder(head)` likho (Python aur C me: `balanced_preorder`) jise list ka pehla node milta hai aur jo preorder lautata hai.
