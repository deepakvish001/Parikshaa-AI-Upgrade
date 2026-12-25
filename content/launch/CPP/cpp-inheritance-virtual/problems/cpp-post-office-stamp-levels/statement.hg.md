Post office mein teen tarah ke letters hain, har ek pichhle par bana hai: `Letter`, phir `Registered`, phir `Express`. Har ek constructor mein weight `w` leta hai.

`fee()` virtual hai: `Letter` ka kharch `w`, `Registered` ka `Letter` fee plus `20`, aur `Express` ka `Registered` fee ka teen guna.

**Teeno classes likho.** Har constructor `<Class> in <fee>` print kare aur har destructor `<Class> out <fee>`, jahan `<Class>` uski apni class hai aur `<fee>` wo hai jo `fee()` wahin, us constructor ya destructor ke andar call karne par deta hai.

Program ek baar mein ek object banata hai, `pay <fee>` print karta hai, aur use destroy karta hai.
