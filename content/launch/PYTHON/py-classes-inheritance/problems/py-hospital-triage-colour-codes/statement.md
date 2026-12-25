At the gate of a hospital every patient gets one colour. The colours are fixed, from most urgent to least: `RED`, `YELLOW`, `GREEN`, `BLUE`, with the codes 1, 2, 3, 4.

**Write `Triage` as an enumeration** with these four members, in this order, with values 1 to 4.

- `CRITICAL` is a second name for `RED`, not a fifth colour.
- `member.step_up()` returns the colour one step more urgent. `RED` stays `RED`.

The program around it is written for you. It uses `Triage[name]`, `Triage(code)`, loops over `Triage`, and uses members as dictionary keys.
