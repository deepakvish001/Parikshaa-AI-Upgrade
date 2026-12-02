Ye nishaan batate hain ki hashing ka jaal intezaar kar raha hai:

- Problem me open hacks hain, ya "contest ke baad bane" uniform tests. `unordered_map` ke khilaaf anti-hash tests ki ummeed rakho.
- Keys bade numbers hain jo input apni marzi se chunta hai (10^9 ya 10^18 tak), aur n lagbhag 10^5 se 2 · 10^5 hai.
- Jawab 2 counts, 2 sums ya 2 maps compare karta hai, aur tum Java likh rahe ho.
- Key ek pair, point, segment ya kuch numbers ek saath hai.

Submit se pehle ek plan:

1. C++: kya integer keys wala har `unordered_map` aur `unordered_set` `SafeHash` use kar raha hai? Agar nahi, to `map` par jao, ya sort karke scan karo.
2. Java: kya koi `==` 2 `Integer`, `Long` ya doosri boxed values compare kar raha hai? Use `.equals` karo ya `int` values compare karo.
3. Composite keys: kya key 1 to 1 hai? Sabse bada part aur sabse badi key likho; check karo ki multiplication 64 bits me hota hai; negatives ke liye offset jodo; agar order maayne nahi rakhta to normalise karo.
4. Sabse buri keys ke saath stress test banao jo tum soch sako: sab 1 number ke multiples, sab barabar, sab counts 127 se upar.

Interviews ise code se zyaada theory ki tarah poochhte hain: "hash map ka worst case kya hai, aur tum use kaise bachaoge?" Achha jawab O(n) worst case, uski wajah (bahut keys 1 bucket me), aur fixes batata hai: randomised hash, balanced tree map, ya Java ke tree buckets.
