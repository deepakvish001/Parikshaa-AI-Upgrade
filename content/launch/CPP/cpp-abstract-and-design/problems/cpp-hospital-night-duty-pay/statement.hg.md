Ek hospital raat ke baad apne logon ko pay deta hai. Classes likhi hui hain: `Person` base hai; `Nurse` (`nights`), `Doctor` (`patients`) aur `Visitor` persons hain; `Surgeon` ek `Doctor` hai jiske paas `operations` hai. `OnCall` alag interface hai jisme `calls` hai. Kuch nurses, doctors aur surgeons **saath mein** `OnCall` bhi hain.

**`long long payFor(const Person& p)` likho**, `dynamic_cast` se.

- Nurse ko har night ke 700 milte hain.
- Doctor ko har patient ke 300.
- Surgeon ko doctor wala pay **aur** har operation ke 9000.
- Jo bhi `OnCall` hai use har call ke 400 aur.
- Visitor ko 0.

`Person` mein type batane wala koi member nahi hai, aur tum classes badal nahi sakte.
