**`Inbox` class aur `CountVisitor`, `SearchVisitor` aur `ExportVisitor` visitors likho**, message ki classes ko chhue bina: wo di hui hain aur poori hain.

Message ya to `TextMessage(sender, words)` hai, ya `VoiceMessage(sender, seconds)`, ya `ForwardMessage(sender, inner)`, jahan `inner` koi bhi doosra message hai, forward kiya hua bhi. `accept(visitor)` in mein se ek call karta hai: `visitText`, `visitVoice` ya `visitForward`. **Forward khud `inner` par nahi jaata**: andar jaana hai ya nahi, ye har visitor tay karta hai.

- `Inbox()`: `add(message)`, aur `visit(visitor)`, jo visitor ko har message ke paas bhejta hai, daalne ke kram mein.
- `CountVisitor()`: `texts()`, `voices()`, `forwards()`. Forward ek forward gina jaata hai; andar wala nahi gina jaata.
- `SearchVisitor(word)`: `found()` un messages ki jagah deta hai jinme `word` hai, badhte kram mein. Pehle visit hue message ki jagah `1` hai, aur har diya gaya message ek jagah leta hai. Text mein uske apne words hote hain, sirf poora word milta hai. Voice mein koi nahi. Forward mein wahi hai jo uske `inner` mein hai, chahe kitna bhi gehra. Sender mein search nahi hota.
- `ExportVisitor()`: `lines()` har diye gaye message ki ek line deta hai: text ke liye `asha:hi+ravi`, voice ke liye `ravi:[12s]`, aur forward ke liye `meena>` aur uske baad `inner` ki line.

`found()` aur `lines()` har baar nayi list dete hain, jise lene wala badal sakta hai. Ek visitor kai inbox par ja sakta hai; jagah aur lines aage badhti hain. Visitor kisi message ko na badle.

Program ke paas apna visitor hai, `PeopleVisitor`, saare senders ke liye.

`sender`, `words`, `seconds` aur `inner` Java aur C++ mein methods hain, Python aur JavaScript mein fields. Python mein methods `visit_text`, `visit_voice` aur `visit_forward` hain.
