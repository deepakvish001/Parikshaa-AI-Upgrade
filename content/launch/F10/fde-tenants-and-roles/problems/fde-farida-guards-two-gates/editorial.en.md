## The idea

"Which society does she belong to?" has no single answer once a person works at two. Three questions take its place: which one does **this request** mean, does she work there, and **as what there**. The address answers the first, her list the other two.

## Step by step

**1. One middleware for `/s/:society`.** It looks for the entry of her list with the society of the address and puts it on `req`. No entry: `404`, in the same words as for a society that does not exist.

**2. The role comes from the same entry.** `req.place.role` is her role *here*. `places.some((p) => p.role === "supervisor")` would make her a supervisor by day too.

**3. The id and the address must agree.** Gopal may delete at Rose, and `/s/rose/visits/1` names a visit of Palm. He sees both, so a check like "is it one of his?" lets it through, and Palm loses a visit without a supervisor of Palm. The search therefore has both: this id **and** this society.

**4. All her societies together.** `GET /inside` is the one place where her whole list counts. It says so openly and gives a number for each society, never one sum.

## Why not remember the society

A "current society" kept on the server, or in a variable of the file, belongs to nobody: the tablet switches it while the phone is writing. `placesOf` takes 15 ms, and in that time another request has changed it. With the society in the address each request is complete, and a saved link opens the same page tomorrow.

## At the customer

Clear up last night's rows with their supervisor, not on your own: only the two gates know which visits were written in the wrong register.

[[code-tabs]]
