Library apni booklets ka index banati hai. Har booklet ki ek id aur kuch words hote hain. Booklets aati hain aur phenki jaati hain, aur readers poochhte hain ki kaunsa word kis booklet mein hai.

**Class `Index` likho** jisme ye methods hon:

- `boolean add(int id, List<String> words)` booklet jodta hai. Word uske andar dobara ho sakta hai. Id pehle se ho to `false` deta hai aur kuch nahi badalta.
- `boolean remove(int id)` booklet hataata hai, na ho to `false`.
- `String find(String word)` batata hai kitni booklets mein word hai, phir sabse chhoti ids, zyada se zyada 3, space se alag.
- `String prefix(String start)` zyada se zyada 3 words deta hai, chhote pehle, jo `start` se shuru hote hain aur kisi booklet mein hain, har ek `word:count` ki shakal mein, space se alag. Koi na ho to `-`.
- `String both(String a, String b)` batata hai kitni booklets mein dono words hain, phir aisi sabse chhoti id agar koi ho.

Sawaal se index badalna nahi chahiye.
