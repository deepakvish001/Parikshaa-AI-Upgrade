**Teen tarah ke saamaan mein `accept`, `Cart` class, aur `TaxVisitor`, `WeightVisitor` aur `LabelVisitor` visitors likho**, taaki cart ke baare mein naya sawaal aane par saamaan ki classes na badalni pade.

Do interfaces diye hue hain. `Item` mein `accept(visitor)` hai. `Visitor` mein `visitBook(book)`, `visitFruit(fruit)` aur `visitLamp(lamp)` hain. Saamaan ki classes bhi di hui hain, bas unka `accept` baaki hai: wo visitor ka wahi ek method call karta hai jo us par fit hai, ek baar, aur khud ko deta hai.

- `Cart()` khaali shuru hota hai.
  - `add(item)` ek item daalta hai.
  - `visit(visitor)` visitor ko har item ke paas bhejta hai, daalne ke kram mein.
- `TaxVisitor()`: `total()` rupaye mein tax deta hai. Book par tax nahi. Fruit ka daam `perKilo * grams / 1000` hai, neeche round karke, aur tax uska `5` %. Lamp par price ka `18` %. **Har item** ka tax alag se neeche round hota hai.
- `WeightVisitor()`: `total()` grams deta hai. Book ka weight `100` hai aur har page ka `3` aur. Fruit aur lamp apne grams jaante hain.
- `LabelVisitor()`: `labels()` har baar nayi list deta hai, visit ke kram mein: `book:name`, `fruit:name:300g`, `lamp:name:9w`. Lene wala us list ko badal sakta hai.

Ek visitor kai carts par ja sakta hai, ya ek hi cart par do baar: wo apne purane jod mein aage jodta rehta hai. Do visitors kuch bhi share nahi karte.

Program ke paas apna chautha visitor hai, `CostVisitor`, isliye `Cart` ko koi bhi visitor lena hai.

Saamaan ka data (`name`, `price`, `grams` waghera) Java aur C++ mein methods hain, Python aur JavaScript mein fields. Python mein methods `visit_book`, `visit_fruit` aur `visit_lamp` hain, aur field `per_kilo` hai.
