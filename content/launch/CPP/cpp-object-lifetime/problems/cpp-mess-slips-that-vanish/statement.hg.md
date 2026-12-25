Hostel mess har request ke liye kaagaz ki ek slip likhti hai. **Class `Slip` aur function `serve` likho.**

`Slip(const string& name)` `write <name>` print karta hai. Slip destroy hone par `tear <name>` print hota hai. Usmein ek method `string owner() const` hai.

Do functions diye hue hain: `show(const Slip& s)` `read <name>` print karta hai, aur `ring()` `bell` print karta hai. `void serve(int kind, const string& name)` theek ek slip banata hai aur theek ek baar bell bajata hai:

- kind `1`: slip kabhi padhi nahi jaati aur turant, bell se pehle, phaad di jaati hai.
- kind `2`: slip `show` se padhi jaati hai aur uske turant baad, bell se pehle, phaad di jaati hai.
- kind `3`: slip `show` se padhi jaati hai, bell bajti hai, aur tabhi wo phaadi jaati hai.
- kind `4`: pehle bell bajti hai; phir slip likhi, padhi aur phaadi jaati hai.
