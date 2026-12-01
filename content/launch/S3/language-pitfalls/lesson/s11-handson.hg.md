**Task: bade numbers ke residues.** Aapko q numbers milte hain, har ek -10^18 aur 10^18 ke beech, aur 10^18 tak ka ek modulus m. Har number ka 0 se m - 1 ki range wala residue chhapo, phir unke total ka residue.

Starter `a % m` chhapta hai, to har negative number negative line deta hai. Har residue ko 0 se m - 1 me lao. Phir har step ke baad total ko reduce rakho, kyunki 10^18 ki q kachchi values jodna 64 bits ko overflow karta hai. Jaancho ki beech ke steps 2 · 10^18 se neeche rahein, jo `long long` aur `long` me fit hota hai.
