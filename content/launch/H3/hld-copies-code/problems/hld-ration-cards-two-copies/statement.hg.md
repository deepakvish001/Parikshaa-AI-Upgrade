**Ek class `Copy` likho jo ek office ki ration card list ko hashes ke tree me rakhe, aur kam hashes maang kar wo cards dhoondhe jin par doosra office alag hai.**

Cards ke number 0 se `size - 1` tak hain, aur `size` 2 ki power hai. Har card par kuch kilos hain, shuru me 0.

**Tree.** Part 1 root hai. Part `p` ka left half `2p` aur right half `2p + 1` hai. Parts `size` se `2 * size - 1` leaves hain; card `c` leaf `size + c` hai. `size` 1 ho to root hi akela leaf hai. Leaf ka hash `leaf(card, kilos)` hai, baaki har part ka `join(left hash, right hash)`; dono functions diye hue hain.

Program har office ke liye ek `Copy(size)` banata hai aur ye call karta hai:

- `put(card, kilos)`: card ke kilos set karo. Kuch mat lautao.
- `hash(part)`: is part ka apna hash lautao.
- `differing(ask)`: un cards ki sorted list lautao jinke kilos doosre office me alag hain. `ask(part)` doosre office ka us part ka hash lautata hai. Program in calls ko ginta hai.

**Hash maangte samay bilkul ye niyam follow karo:**

1. Sabse pehle root maango. Koi part do baar mat maango.
2. Kisi part ka hash tumhare jaisa ho to uske saare cards same hain. Uske neeche kuch mat maango.
3. Koi part alag ho aur leaf na ho, to uska left half maango. Wo same ho to right half alag hi hoga: uska hash maange bina use alag maano. Left half alag ho to right half bhi maango.

Tum bharosa kar sakte ho ki alag parts ke hash alag hote hain. Doosre office ka koi hash khud mat nikaalo.

**Java, C++ aur JavaScript me.**

- Java: `differing` ko doosra office ek object ke roop me milta hai; `ask(part)` ki jagah `other.ask(part)` likho. C++ aur JavaScript me `ask` ek function hai.
- Java aur C++: har hash `long` (`long long`) hai. `differing` `List<Integer>` (Java) ya `vector<int>` (C++) lautata hai.
- JavaScript: hashes aam numbers hain; `BigInt` ki zaroorat nahi hai.
