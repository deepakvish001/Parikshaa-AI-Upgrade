Ek library mein members `1` se `n` tak hain, aur ek member zyada se zyada `limit` books rakh sakta hai. Desk ka program shikayat karne ke liye **tumhari likhi do classes** throw karta hai.

`class LimitError`, `std::runtime_error` se derived:
- constructor `LimitError(int member, int extra)`, jahan `extra` limit se upar books ki ginti hai;
- `what()` deta hai `member M is over by E`;
- `int member() const` aur `int extra() const` do numbers dete hain.

`class NoMember`, **seedha `std::exception` se** derived:
- constructor `NoMember(int id)`;
- `what()` deta hai `no member X`;
- `int id() const` number deta hai.

Baaki program likha hua hai. Wo ye objects throw karta hai, unhe tumhari class ya standard base class ki tarah catch karta hai, har `LimitError` ki copy rakhta hai, aur ant mein sabse bade `extra` wali copy dikhata hai (tie ho to sabse pehli).
