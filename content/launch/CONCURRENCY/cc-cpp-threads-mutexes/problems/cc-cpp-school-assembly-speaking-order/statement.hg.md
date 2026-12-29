`n` students ko apne numbers `0, 1, …, n - 1` ke order mein bolna hai. Har student ek thread hai, aur threads **kisi bhi order mein aate hain**.

**Class `Assembly` likho** jisme `void speak(int pos, const function<void()>& say)` ho. Wo tab tak wait kare jab tak chhote number wale saare students bol na lein, phir `say()` ek baar, calling thread par, chalaye. `0` se `n - 1` tak har `pos` ek hi object par `speak` exactly ek baar call karta hai.

`std::mutex` use karo, aur `std::condition_variable` ki jagah `CondVar`: usmein wahi `wait(lock)`, `wait(lock, predicate)`, `notify_one()` aur `notify_all()` hain.

Bahar ka program threads ko input order mein start karta hai, aur soya thread bina badlaav ke bhi jaag sakta hai, jaise asli condition variable mein. Wo roll numbers bole gaye order mein print karta hai.
