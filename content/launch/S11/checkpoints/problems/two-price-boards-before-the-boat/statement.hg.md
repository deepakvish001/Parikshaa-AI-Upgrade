Ek machhli shipping boat river delta ke point `1` se chalti hai. Channels ek tree banate hain: point `i` (`i ≥ 2`) par point `parent[i]` se aate hain, aur `parent[i] < i`. Jis point se aage koi channel nahi jaata wo ek **dock** hai. Har dock par ek board hai jis par likha hai ki wo catch ka kya bhaav deta hai.

Baaki har point ek fork hai, aur wahan ek aadmi agla channel chunta hai:

- `S`: **tum**, yaani sender, chunte ho. Tumhe ooncha bhaav chahiye.
- `H`: harbour master chunta hai. Wo chahta hai ki tumhe kam bhaav mile.

`who[i]` fork ke liye `S` ya `H` hai aur dock ke liye `M`.

**Boat chalne se pehle** tum do docks ke boards aapas me badal sakte ho, **zyada se zyada ek baar**. Harbour master uske baad wale boards dekhta hai. Dono ko poora delta pata hai aur dono hamesha sabse achha chunte hain.

**Wo sabse bada bhaav batao jo tumhe pakka mil sakta hai.**

Function `bestPrice(n, parent, who, price)` likho (Python aur C me: `best_price`) jo ye bhaav lautaye. Arrays index `1` se use hote hain.
