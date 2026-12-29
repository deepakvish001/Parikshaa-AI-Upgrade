Teen letter classes likho, har ek pichhli par bani (`Letter`, phir `Registered`, phir `Express`), jinke constructors aur destructors wo fee print karein jo unhe dikhti hai.

Har ek constructor mein weight `w` leta hai. `fee()` virtual hai: `Letter` ka kharch `w`, `Registered` ka `Letter` fee plus `20`, aur `Express` ka `Registered` fee ka teen guna.

Har constructor `<Class> in <fee>` print kare aur har destructor `<Class> out <fee>`, jahan `<Class>` uski apni class hai aur `<fee>` wo hai jo `fee()` wahin, us constructor ya destructor ke andar call karne par deta hai.

Program ek baar mein ek object banata hai, `pay <fee>` print karta hai, aur use destroy karta hai.
