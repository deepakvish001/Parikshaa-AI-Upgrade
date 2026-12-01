Interviews me two pointers "sorted array me diye gaye jod wala pair", "3 numbers jinka jod 0 ho", "in place duplicates hatao" aur "2 sorted arrays merge karo" ke roop me aata hai. Ye doosre problems ke andar bhi chhupa hota hai. "Kya ye string palindrome hai?" `l` aur `r` ko ek doosre ki taraf chalata hai. "Kya `s` `t` ke andar kram se chhupa hai?" har string par 1 pointer chalata hai.

Achha jawab ek raasta pakadta hai. Brute force aur uski cost batao. Dekho ki data sorted hai, ya ho sakta hai. Batao kaunsa move safe hai, aur kyun. Cost do: walk ke liye O(n), plus sort ke liye O(n log n). Phir edge cases ka naam lo: koi pair nahi, duplicates, 1 element, aur overflow.

Interviewers aksar proof poochhte hain. Chhota rakho: "har kadam ek aisa element hatata hai jo kisi jawab me nahi ho sakta, to jawab kabhi nahi hatta."

Contests me (ratings lagbhag 1000 se 1800, aur ICPC) two pointers aksar ek bade idea ka 1 kadam hota hai. Jaise, ek range me jod wale pairs `count(≤ R) - count(≤ L - 1)` se gino, ya 2 lists ko ek key se sort karke milaao.
