Ek mela ground me seats `R` rows aur `C` columns ke grid me hain. Tickets `1` se `R × C` tak numbered hain, aur wo **ring by ring** baante jaate hain, bahar se andar ki taraf.

Ring 1 grid ka bahari border hai. Ring 2 us hisse ka border hai jo ring 1 hatane ke baad bachta hai, aur aise hi aage.

- Har ring apni **top-left** seat se shuru hoti hai.
- Rings 1, 3, 5, ... **clockwise** chali jaati hain: pehle right ki taraf.
- Rings 2, 4, 6, ... **anticlockwise** chali jaati hain: pehle neeche ki taraf.
- Agar ring ek akeli row hai, to use left se right chalte hain. Agar akela column hai, to upar se neeche.

Agli ring agle ticket number se shuru hoti hai.

**`q` ticket numbers `k` me se har ek ke liye uski seat ki row aur column batao.** Rows aur columns 1 se gine jaate hain.

Function `findSeat(R, C, k)` likho (Python aur C me: `find_seat`).
