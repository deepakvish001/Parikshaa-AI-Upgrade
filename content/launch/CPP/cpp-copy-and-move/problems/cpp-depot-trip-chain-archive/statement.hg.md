Ek bus depot har trip ke stops ko nodes ki chain ki tarah likhta hai. Uske paas `k` boards hain aur purani chains ka ek archive.

**Class `TripChain` likho.** Program tumhe `struct Node { int stop; Node* next; }` deta hai, jo `Node::alive` mein abhi maujood nodes aur `Node::made` mein ab tak bane nodes ginta hai. Tumhari chain apne nodes ki owner hai aur ye deti hai:

- `TripChain()`: ek khaali chain.
- `void add(int stop)`: ant mein ek naya node.
- `void dropFirst()`: pehla node destroy karta hai; khaali chain par kuch nahi hota.
- `int length() const`, `long long total() const` (stops ka sum), `int first() const` (khaali ho to `-1`).
- **Copy** (constructor ya assignment) source ke har stop ke liye ek naya node banata hai. Phir dono chains independent hain, aur target ke purane nodes destroy ho jaate hain.
- **Move** (constructor ya assignment) koi node nahi banata. Target source ke nodes le leta hai aur apne purane destroy karta hai; source khaali ho jaata hai aur dobara use ho sakta hai.
- Chain ko khud ko assign karna, copy se ya move se, kuch nahi badalta aur koi node nahi banata.
- Destroy hoti chain apne saare nodes destroy karti hai.

Class ke aas paas ka program archive ko `std::vector<TripChain>` mein rakhta hai aur `reserve` kabhi call nahi karta. **Jab vector bada hota hai, usme pehle se rakhi chains ke liye koi naya node nahi banna chahiye.**
