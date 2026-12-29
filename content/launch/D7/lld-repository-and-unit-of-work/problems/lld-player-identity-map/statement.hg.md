**`PlayerRepository` class likho**, jo table se kabaddi players padhti hai aur **har record ke liye ek hi object** deti hai, player ko jitni baar aur jis bhi raaste se maanga jaaye.

Do classes aur ek interface diye hue hain:

- `Row` wo hai jo table mein hai: `id`, `team`, `points`.
- `Player(id, team, points)` wo object hai jiske saath program kaam karta hai. Uske `points` badal sakte hain.
- `PlayerTable` wo table hai jo program deta hai. `rowById(id)` row deta hai, ya kuch nahi jab row na ho. `rowsOfTeam(team)` rows ki list deta hai, ids alphabetical kram mein.

Tumhari class:

- `PlayerRepository(table)` bina kisi loaded player ke shuru hoti hai.
- `byId(id)` player deta hai, ya kuch nahi jab table mein aisi row na ho. Jo player pehle se loaded hai uske liye ye table se **nahi** poochta.
- `ofTeam(team)` har baar `rowsOfTeam` se poochta hai aur players rows ke kram mein deta hai.
- `forget()` saare loaded players chhod deta hai. Uske baad har player naye sire se padha jaata hai aur naya object hota hai.

**Loaded player table se upar hai.** Program player ke `points` badalta hai aur wapas nahi likhta; is beech doosra program row badal sakta hai. Jab tak player loaded hai, dono methods wahi object dete hain, program ke points ke saath. Kisi ek method se loaded player doosre ke liye bhi loaded hai.

**Jo id nahi mili use yaad nahi rakhte**: row baad mein jud sakti hai, isliye agla `byId` table se phir poochta hai.

Ek table par do repositories ho sakti hain. Har ek ke apne objects hain.

"Kuch nahi" Python mein `None`, Java aur JavaScript mein `null` hai; C++ mein row ke liye khaali `optional<Row>` aur player ke liye `nullptr`, kyunki players `shared_ptr<Player>` hain. Python mein methods `row_by_id`, `rows_of_team`, `by_id`, `of_team` aur `forget` hain.
