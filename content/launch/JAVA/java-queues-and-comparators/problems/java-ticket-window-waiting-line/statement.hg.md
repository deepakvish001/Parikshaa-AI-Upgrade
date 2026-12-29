Class `TicketLine` likho: ek line jahan passengers **peechhe** judte hain aur **aage** se serve hote hain.

- `void join(String name)`: peechhe jodo.
- `String serve()`: aage wale ko hata kar naam do, khaali ho to `"-"`.
- `String front()`: bina hataaye aage wala naam, ya `"-"`.
- `String skip()`: aage wale (paise taiyaar nahi) ko peechhe bhejo aur naam do, ya `"-"`.
- `int closeInto(TicketLine other)`: ye window band: saare passengers `other` ke peechhe, **order wahi**. Kitne gaye wo do.
- `String listing()`: aage se peechhe naam, ek space se alag, ya `"-"`.

Program mein do windows `1` aur `2` hain. Band window par passengers phir aa sakte hain.
