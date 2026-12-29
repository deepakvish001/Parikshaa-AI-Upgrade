**Write `answer_calls(tools, calls)`: run each tool that the model asks for and send its answer back.**

A hotel's chat helper cannot look into the hotel's system. The model only writes which tool it wants, such as `room_status` for a room, and your code runs it.

- `tools` is a list of dicts with `"name"` and `"run"`. `run` is a function that takes one dict, the arguments. If a name comes twice, the **later** one counts: a hotel may replace a common tool.
- `calls` is a list of dicts with `"id"`, `"tool"` and usually `"args"`. If `"args"` is missing or is `None`, give the tool an empty dict.

Every tool that is called is in the list. `None`, `0` and an empty list are answers too: send them back as they are.

**Return one dict for each call, in the order of the calls: `{"id": the call's id, "result": what the tool gave}`.**

The program around your function builds the tools and prints your answers.
