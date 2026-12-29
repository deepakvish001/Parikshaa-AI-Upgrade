**Class `TripChain` likho**, trip stops ki chain. Program `struct Node { int stop; Node* next; }` deta hai, jo `Node::alive` mein maujood nodes aur `Node::made` mein ab tak bane nodes ginta hai. Chain apne nodes ki owner hai:

- `TripChain()`: khaali.
- `void add(int stop)`: ant mein ek naya node.
- `void dropFirst()`: pehla node destroy; khaali chain par kuch nahi.
- `int length() const`, `long long total() const` (stops ka sum), `int first() const` (khaali ho to `-1`).
- **Copy** (constructor ya assignment) source ke har stop ka naya node banata hai. Chains phir independent hain, target ke purane nodes destroy.
- **Move** (constructor ya assignment) koi node nahi banata. Target source ke nodes leta aur apne purane destroy karta hai; source khaali aur dobara use ke layak.
- Self-assignment, copy ya move se, kuch nahi badalta aur node nahi banata.
- Destroy hoti chain saare nodes destroy karti hai.

Program ke paas `k` boards aur `std::vector<TripChain>` ka archive hai, aur wo `reserve` kabhi call nahi karta. **Vector bada hone par usme pehle se rakhi chains ke liye koi naya node nahi banna chahiye.**
