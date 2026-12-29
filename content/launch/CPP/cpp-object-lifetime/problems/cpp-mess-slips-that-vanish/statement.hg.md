Class `Slip` aur function `serve` likho, taaki har mess slip theek sahi pal par phate.

`Slip(const string& name)` `write <name>` print karta hai; destroy hui slip `tear <name>`. Isme `string owner() const` hai. Diye hue: `show(const Slip& s)` `read <name>` print karta hai, aur `ring()` `bell`.

`void serve(int kind, const string& name)` theek ek slip banata hai aur bell theek ek baar bajata hai:
- kind `1`: slip kabhi padhi nahi jaati, turant phatti hai, bell se pehle.
- kind `2`: slip `show` se padhi jaati hai aur turant phatti hai, bell se pehle.
- kind `3`: slip `show` se padhi jaati hai, bell bajti hai, tab phatti hai.
- kind `4`: pehle bell; phir slip likhi, padhi aur phaadi jaati hai.
