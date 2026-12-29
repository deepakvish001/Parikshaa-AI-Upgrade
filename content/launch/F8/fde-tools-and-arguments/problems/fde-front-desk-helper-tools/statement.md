A hotel group is getting a chat helper for its front desk. The model cannot look into the hotel's system itself. It only writes which tool it wants: "call `room_status` for room 204". Your code runs the tool and sends the answer back.

**Write `answer_calls(tools, calls)`.** Return one dict for each call, in the order of the calls: `{"id": the call's id, "result": what the tool gave}`.

- `tools` is a list of dicts with `"name"` and `"run"`. `run` is a function that takes one dict, the arguments. The group's common tools come first, then the hotel's own. If a name comes twice, the **later** one counts: a hotel may replace a common tool.
- `calls` is a list of dicts with `"id"`, `"tool"` and usually `"args"`. If `"args"` is missing or is `None`, the tool takes no arguments: give it an empty dict.
- `None`, `0` and an empty list are answers too. Send them back as they are.

Every tool that is called is in the list. The program around your function builds the tools from the hotel's data and prints your answers.
