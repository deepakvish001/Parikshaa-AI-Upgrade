School assembly mein `n` students ko apne numbers `0, 1, …, n - 1` ke order mein bolna hai. Har student ek thread hai, aur threads **kisi bhi order mein aate hain**.

**Class `Assembly` likho** jisme function `void speak(int pos, const function<void()>& say)` ho. Wo tab tak wait kare jab tak chhote number wale saare students bol na lein, phir `say()` ek baar, usi calling thread par, chalaye. `0` se `n - 1` tak har `pos` ek hi object par `speak` exactly ek baar call karta hai.

`std::mutex` use karo, aur `std::condition_variable` ki jagah `CondVar`: usmein wahi `wait(lock)`, `wait(lock, predicate)`, `notify_one()` aur `notify_all()` hain.

Class ke aas paas ka program likha hua hai. Wo threads ko input ke order mein start karta hai, aur soya hua thread bina kisi badlaav ke bhi jaag sakta hai, jaisa asli condition variable mein bhi ho sakta hai. Wo roll numbers usi order mein print karta hai jismein bole gaye.
