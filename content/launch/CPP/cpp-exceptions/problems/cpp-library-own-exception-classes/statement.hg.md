Library desk program jo do exception classes throw karta hai, wo likho; members `1` se `n` tak numbered hain aur zyada se zyada `limit` books rakh sakte hain.

`class LimitError`, `std::runtime_error` se derived:
- constructor `LimitError(int member, int extra)`, jahan `extra` limit se upar books ki ginti hai;
- `what()` deta hai `member M is over by E`;
- `int member() const` aur `int extra() const` do numbers dete hain.

`class NoMember`, **seedha `std::exception` se** derived:
- constructor `NoMember(int id)`;
- `what()` deta hai `no member X`;
- `int id() const` number deta hai.

Baaki likha hua hai. Wo ye objects throw karta hai, unhe tumhari class ya standard base class ki tarah catch karta hai, har `LimitError` ki copy rakhta hai, aur ant mein sabse bade `extra` wali copy dikhata hai (tie ho to sabse pehli).
