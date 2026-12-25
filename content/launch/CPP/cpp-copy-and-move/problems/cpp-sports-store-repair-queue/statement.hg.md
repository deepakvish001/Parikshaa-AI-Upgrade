Ek sports store bats aur nets repair karta hai, pehle aao pehle pao. Program bats ki ek queue aur nets ki ek queue rakhta hai aur har kit item ki copy aur move ginta hai.

Types `Bat` aur `Net` likhe hue hain. Dono default se ban sakte hain, copy aur move ho sakte hain, aur ek `id` rakhte hain. Copy **throw** kar sakti hai. `Bat` ka move throw nahi kar sakta (wo `noexcept` hai); `Net` ke moves aise mark nahi hain.

**Class template `LoanQueue<T>` likho:**
- `LoanQueue()` khali hai, capacity `0`. Destructor sab free karta hai.
- `void add(const T& x)` `x` ki copy peeche rakhta hai; `void add(T&& x)` `x` ko peeche move karta hai. `x` queue ka apna `front()` bhi ho sakta hai.
- `void take(T& out)` aage wala item hata kar `out` mein **move** karta hai. Ye tabhi bulaya jaata hai jab queue khali na ho.
- `const T& front() const`, `int size() const`, `int capacity() const`.
- **Growth.** Jab `add` ko `size == capacity` mile, nayi capacity `1` hoti hai agar pehle `0` thi, warna double. Pehle se maujood har item ek baar nayi storage mein jaata hai: `T` ka move throw na kar sake to move, warna copy.
- Iske alawa `add` naye item ko theek ek baar copy ya move karta hai, aur `take` theek ek baar move. Aur kuch item copy ya move nahi karta.
- Agar `add` ke dauraan copy throw kare, to queue **pehle jaisi** rehti hai: wahi items, wahi capacity.
