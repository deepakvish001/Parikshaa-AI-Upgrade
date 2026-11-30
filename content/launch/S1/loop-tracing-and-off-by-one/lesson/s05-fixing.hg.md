Jab loop galat jawab de, ye kadam kram se karo:

1. **Sabse chhota fail hone wala input dhoondho.** n = 0, 1, 2 haath se aur program se try karo.
2. Kaagaz par **trace karo** aur har round ke baad har variable ki expected value likho.
3. Loop ke andar error stream par debug line se **asli values chhapo** (C++ me `cerr`, Java me `System.err`; Udaharan 3). Judge sirf normal output padhta hai, par Studio dono dikhata hai.
4. **Dono tables milao.** Pehli alag row bug ki taraf ishaara karti hai: galat shuruaat, galat shart, ya body me lines ka galat kram.
5. **Ek cheez badlo**, dobara chalao, aur submit se pehle **debug line hatao**.

Aam sudhaar: `<` ↔ `<=`, 0 ↔ 1 se shuru, update ko use ke baad (ya pehle) le jaana, variable ko andar ki jagah loop ke bahar reset karna.
