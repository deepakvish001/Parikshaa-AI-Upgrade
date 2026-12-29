A theatre has `n` rooms and `m` two-way passages. Room `i` has `people[i]` crew members. Some rooms also have a door to the street.

**Exactly one room fills with smoke.** Nobody can enter or cross it, and its street door (if it has one) cannot be used. A person in another room is **trapped** if no route leads from their room to a working street door. People inside the smoky room are not counted.

**Find the room whose smoke traps the most people, and that number.** If several rooms trap the same largest number, take the smallest room number. With all rooms clear, every room can reach a street door.

Write the function `worstSmoke` (in Python and C: `worst_smoke`) that returns the room and the number of trapped people.
