**Chaar rules likho jinhe jod kar bade rules ban sakein: `AtLeast`, `AllOf`, `AnyOf` aur `Not`.** Ek scholarship office inse batata hai ki kaun apply kar sakta hai.

Do cheezein di hui hain. `Student` ke paas `get(field)` hai, jo `marks`, `income` ya `distance` ka number deta hai. `Rule` interface mein ek method hai, `passes(student)`, jo true ya false deta hai.

- `AtLeast(field, least)` tab pass hota hai jab student ka wo field `least` ya zyada ho.
- `AllOf(rules)` tab pass hota hai jab list ka har rule pass ho. Wo list ke kram mein poochta hai aur **jo pehla rule pass na ho, wahin ruk jaata hai**. Khaali list par pass hota hai.
- `AnyOf(rules)` tab pass hota hai jab list ka ek rule pass ho. Wo usi kram mein poochta hai aur **jo pehla rule pass ho, wahin ruk jaata hai**. Khaali list par pass nahi hota.
- `Not(rule)` tab pass hota hai jab `rule` pass na ho.

Juda hua rule kisi aur jude hue rule ka hissa ban sakta hai, aur ek rule kai rules ka hissa ho sakta hai. Rule se ek ke baad ek kai students ke baare mein poochha jaata hai, aur wo kisi ko yaad nahi rakhta: har `passes` phir se poochta hai.

`AllOf` ya `AnyOf` ko di hui list program apne paas rakhta hai aur baad mein usme aur jod sakta hai. **Aisa hone par tumhara rule nahi badalna chahiye.**

Program ka apna bhi ek rule hai, `Below`. Wo tab pass hota hai jab field limit se kam ho, aur jab bhi usse poochha jaaye wo apna naam likh leta hai.
