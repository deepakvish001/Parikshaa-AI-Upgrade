**`SafeReader` class likho**, jiske saath koi file band karna na bhoole aur na galat kram mein padhe.

Starter ka `LogFile` tabhi chalta hai jab caller `open`, `nextLine` aur `close` isi kram mein call kare. Callers `close` bhool jaate hain, aur ek object ek saath do files nahi padh sakta.

`Store` diya hua hai aur har call likh leta hai:

- `open(name)` ek handle return karta hai, `0` se bada number, ya `0` jab aisi file na ho. Tab kuch khula nahi hota aur kuch band nahi karna.
- `next(handle)` us khuli file ki agli line return karta hai, aur aakhri ke baad `None` (Java aur JavaScript mein `null`). C++ mein `next(handle, line)` `line` ko bharta hai aur aakhri ke baad `false` return karta hai.
- `close(handle)` use band karta hai. Ek hi file do baar khuli ho sakti hai, do handles ke saath.

`SafeReader(store)` likho:

- `each(name, task)` lines ko ek ek karke `task` ko deta hai, har line padhte hi. `task` aage badhne ke liye `true` return karta hai, aur bas ho to `false`; phir koi aur line nahi padhi jaati. `each` `true` return karta hai, ya `false` jab aisi file na ho.
- `count(name)` lines ki ginti return karta hai, aisi file na ho to `-1`.
- `first(name, n)` pehli `n` lines ki list return karta hai, file chhoti ho to kam, file na ho to khaali. `n`-vi line ke baad wo koi line nahi padhta.

Kuch bhi ho, har khuli file **theek ek baar** band hoti hai, method khatam hone se pehle. Ye tab bhi sach hai jab `task` error throw kare: `each` file band karta hai aur error ko apne caller tak jaane deta hai. `task` khud bhi usi `SafeReader` ko istemal kar sakta hai.

Python aur JavaScript mein `task` ek function hai, C++ mein `function<bool(const string&)>`, Java mein `LineTask`.
