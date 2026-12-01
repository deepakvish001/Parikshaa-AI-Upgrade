Joshi sir Nashik ke ek sarkari school me class 8 ko maths padhate hain. School mahine me chalk ka ek hi dabba khareedta hai, isliye wo blackboard par jitne kam ho sake utne brackets likhte hain. Unki notebook me har expression **postfix** me hai (operator apne do operands ke baad aata hai, to `ab-` ka matlab `a - b`), aur wo unhe board par normal **infix** me utaarte hain.

Unki class me sab infix ko in niyamon se padhte hain:

- `^` sabse pehle hota hai, phir `*` aur `/`, phir `+` aur `-`.
- `+`, `-`, `*` aur `/` **left se right** group hote hain: `a-b-c` ka matlab `(a-b)-c`, aur `a/b*c` ka matlab `(a/b)*c`.
- `^` **right se left** group hota hai: `a^b^c` ka matlab `a^(b^c)`.
- Brackets grouping badalte hain: bracket ke andar jo bhi hai wo ek operand hai.

Tumhe `t` postfix lines milti hain. Har operand ek lowercase letter hai, aur operators `+ - * / ^` hain. **Har line ke liye wahi expression sabse kam brackets wale infix me print karo**, taaki jo student ise upar ke niyamon se padhe use bilkul wahi expression mile: har operator ke wahi do operands, usi order me.

Sirf padhne ke niyam maayne rakhte hain, algebra nahi. Jaise postfix `abc++` hai `a+(b+c)`: brackets rehne chahiye, kyunki `a+b+c` ko `(a+b)+c` padha jaayega, jo ek alag expression hai (chahe value wahi ho). Koi space mat likho.

Ek function `fewestBrackets(s)` likho (Python aur C me: `fewest_brackets`) jo ek line ka infix form lautaye. Line bahut lambi aur bahut gehri nested ho sakti hai, isliye recursion use mat karo.
