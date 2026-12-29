**`Field` aur `Form` classes likho**, taaki ek field doosre ko on aur off kar sake, jabki koi field kisi aur field ko nahi jaanta.

Do interfaces diye hue hain: `Mediator` jisme `changed(name)` hai, aur `Rule` jisme `allows(value)` hai.

`Field(name, mediator)` on hokar shuru hota hai, khaali value `""` ke saath:

- `name()`, `value()` aur `enabled()` batate hain ki usme kya hai.
- `setValue(value)` field off ho to `false` deta hai aur kuch nahi badalta. Warna value rakhta hai aur `true` deta hai.
- `setEnabled(on)`: jo field **off** hota hai uski value bhi chali jaati hai. On karne se koi value nahi badalti.
- Jab uski value sach mein doosri ho jaaye, aur sirf tabhi, field apne mediator ka `changed` apne naam ke saath call karta hai, apni nayi haalat poori hone ke **baad**.

`Form()` ek `Mediator` hai aur apne fields khud banata hai:

- `addField(name)` naam pehle se ho to `false` deta hai.
- `field(name)` jode hue naam ka `Field` deta hai.
- `addRule(target, source, rule)`: ab se `target` tabhi on hai jab `rule` `source` ki value ko allow kare. Ek field ke kai rules ho sakte hain; **sabko** allow karna hoga. Rule turant lagta hai. Koi naam anjaan ho, ya `source` `target` se pehle na joda gaya ho, to `false` deta hai aur kuch nahi jodta.

Jo field off hua wo doosron ka source ho sakta hai, isliye ek badlaav aage tak jaa sakta hai. Bina rule wala field on hi rehta hai.

Rule ki classes program ki hain, aur uska apna ek mediator bhi hai. Python mein methods `set_value`, `set_enabled`, `add_field` aur `add_rule` hain.
