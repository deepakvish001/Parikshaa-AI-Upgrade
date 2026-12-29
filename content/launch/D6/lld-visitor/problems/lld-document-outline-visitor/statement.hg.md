**Document ke hisse `Section`, `Paragraph` aur `Picture`, aur visitors `Outline` aur `WordCount` likho.** Chalne ka kaam tree karta hai, visitors sirf sunte hain.

Do base classes di hui hain. `Node` mein `accept(visitor)` hai. `DocVisitor` mein chaar methods hain jo tab tak kuch nahi karte jab tak visitor apna na likhe: `enterSection(section)`, jo true ya false deta hai, `leaveSection(section)`, `visitParagraph(paragraph)` aur `visitPicture(picture)`.

- `Paragraph(words)`, words ki ginti, aur `Picture(name)`: `accept` unka ek method call karta hai.
- `Section(title)`: `add(node)` koi bhi `Node` ant mein jodta hai. `accept(visitor)` teen kaam karta hai:
  1. Khud ko dekar `enterSection` call karta hai.
  2. **Sirf jawab true ho to**, visitor ko har hisse mein bhejta hai, jodne ke kram mein.
  3. Khud ko dekar `leaveSection` call karta hai, **hamesha**, false ke baad bhi.
- `Outline(depth)`: `lines()` har section ke liye `number:title` deta hai, enter hone ke kram mein. Jis section se visit shuru hota hai uska level 1 hai. `depth` level se neeche ke sections list mein nahi aate. Level 1 ka pehla section `1` hai, uske andar ke sections `1.1`, `1.2`, `1.2` ke andar wale `1.2.1`, aur aise hi aage.
- `WordCount()`: `counts()` har section ke liye `title=words` deta hai, enter hone ke kram mein. Section apne andar ke saare paragraphs ke words ginta hai, andar ke sections wale bhi. Title aur picture ka kuch nahi gina jaata. Do sections ka title ek jaisa ho sakta hai.

Ek visitor kai documents par ek ke baad ek ja sakta hai, aur aage badhta hai: outline mein doosra document number `2` hai. Har visit ek section se shuru hota hai. `lines()` aur `counts()` nayi list dete hain, aur visit poora hone par hi call hote hain.

Program ke paas apna visitor hai, `Trace`, jo har call likh leta hai aur kuch sections ke andar nahi jaata.

`title`, `words` aur `name` Java aur C++ mein methods hain, Python aur JavaScript mein fields. Python mein methods `enter_section`, `leave_section`, `visit_paragraph` aur `visit_picture` hain.
