**`Cache` class aur teen eviction rules likho: `OldestFirst`, `LeastRecent` aur `LeastUsed`.** Values cache rakhta hai; rule sirf tay karta hai ki agli kaunsi key jaayegi.

`EvictionRule` interface diya hua hai:

- `added(key)`: ek key jo cache mein nahi thi, andar aayi.
- `used(key)`: cache ki kisi key ko padha gaya ya use nayi value mili.
- `removed(key)`: ek key cache se gayi, wajah kuch bhi ho.
- `choose()` wo key deta hai jo agli jaani chahiye, aur kuch nahi badalta. Ye tabhi call hota hai jab cache mein koi key ho.

Teeno rules aise chunte hain:

- `OldestFirst()`: jo key sabse pehle andar aayi.
- `LeastRecent()`: jis key ka aakhri `added` ya `used` sabse purana hai.
- `LeastUsed()`: jis key ke uses sabse kam hain. Andar aana ek use ginta hai, har `used` ek aur. Barabar ho to wo jo `LeastRecent` chunta. Jo key jaakar dobara aaye wo phir ek se shuru hoti hai.

`Cache(capacity, rule)` khaali shuru hota hai aur zyada se zyada `capacity` keys rakhta hai.

- `get(key)` value deta hai, ya khaali text jab key nahi hai. Sirf mili hui key used ginti hai.
- `put(key, value)`: jo key hai use nayi value milti hai aur wo used ginti hai. Bhare cache mein nayi key ke liye **pehle** chuni hui key jaati hai, phir nayi andar aati hai. Return hoti hai wo key jo gayi, ya khaali text.
- `remove(key)` batata hai ki key thi ya nahi.
- `keys()` keys us order mein deta hai jisme wo andar aayi. Nayi value se key ki jagah nahi badalti. Caller list badal sakta hai.
- `resize(capacity)` nayi capacity rakhta hai. Jab tak keys zyada hain, chuni hui key jaati hai. Return hoti hain wo keys jo gayi, usi order mein.
- `setRule(rule)` chalte cache ka rule badalta hai. Naye, fresh rule ko cache ki har key ke liye `added` bataya jaata hai, `keys()` ke order mein. Purana phir call nahi hota. Koi key nahi jaati.

Program ka apna rule har call likh leta hai. Isliye rule ko theek tabhi call karo jab yahan likha hai, aur `choose()` har jaane wali key ke liye ek baar.

Python mein method ka naam `set_rule` hai.
